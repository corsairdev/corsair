// Generated from docs.slack.dev method reference (2026-12-05). Run the Slack generator (corsair-brain kits/plugin-gen/slack) to update.
// Entries are SlackOperation values; manifest.ts reads them.
export const operationData0: Record<string, () => unknown> = {
	'messages.searchRealTime': () => ({
		id: 'messages.searchRealTime',
		method: 'assistant.search.context',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['search:read.public', 'search:read.files', 'search:read.users'],
			user: [
				'search:read.public',
				'search:read.private',
				'search:read.im',
				'search:read.mpim',
				'search:read.files',
				'search:read.users',
			],
		},
		csv: ['channel_types', 'content_types'],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					description:
						'User prompt or search query Example: What is project gizmo?.',
				},
				action_token: {
					type: 'string',
					description:
						'Send `action_token` as received in a message event. Example: 12345.98765.abcd2358fdea.',
				},
				channel_types: {
					type: 'string',
					enum: ['public_channel', 'private_channel', 'mpim', 'im'],
					description:
						'Mix and match channel types by providing a comma-separated list of any combination of `public_channel`, `private_channel`, `mpim`, `im`.',
				},
				content_types: {
					type: 'string',
					enum: ['messages', 'files', 'enterprise', 'channels', 'users'],
					description:
						'Content types to include, a comma-separated list of any combination of `messages`, `files`, `channels`, `users`.',
				},
				include_bots: {
					type: 'boolean',
					description:
						'Whether the results should include bots. Example: true.',
				},
				include_deleted_users: {
					type: 'boolean',
					description:
						'Whether to include deleted users in the user search results. Defaults to false. Example: false.',
				},
				before: {
					type: 'integer',
					description:
						'UNIX timestamp filter. If present, filters for results before this date. Example: 1754670081.',
				},
				after: {
					type: 'integer',
					description:
						'UNIX timestamp filter. If present, filters for results after this date. Example: 1754670081.',
				},
				include_context_messages: {
					type: 'boolean',
					description:
						'Whether to include context messages surrounding the main message result. Defaults to false if unspecified. Example: true.',
				},
				context_channel_id: {
					type: 'string',
					description:
						'Context channel ID to support scoping the search when applicable.',
				},
				cursor: {
					type: 'string',
					description:
						'The cursor returned by the API. Leave this blank for the first request and use this to get the next page of results. Example: asf91j9jfd.',
				},
				limit: {
					type: 'integer',
					description:
						'Number of results to return, up to a max of 20. Defaults to 20. Example: 20.',
				},
				sort: {
					type: 'string',
					enum: ['score', 'timestamp'],
					description:
						'The field to sort the results by. Defaults to score. Can be one of: score, timestamp.',
				},
				sort_dir: {
					type: 'string',
					enum: ['asc', 'desc'],
					description:
						'The direction to sort the results by. Defaults to desc.',
				},
				include_message_blocks: {
					type: 'boolean',
					description: 'Whether to return the message blocks in the response.',
				},
				highlight: {
					type: 'boolean',
					description:
						'Whether to highlight the search query in the results. Defaults to false if unspecified.',
				},
				term_clauses: {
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
						'A list of term clauses. A term clause is a string with search terms. Search results returned will match every term clause specified (i.e., conjunctive normal form). _Minimum:_ `1` _Maximum:_ `5`',
				},
				modifiers: {
					type: 'string',
					description:
						'A string containing only modifiers in the format of `modifier:value`. Search results returned will match the modifier value. For now modifiers only affect term clauses. Example: has:pin before:yesterday.',
				},
				include_archived_channels: {
					type: 'boolean',
					description:
						'Whether to include archived channels in the search results.',
				},
				disable_semantic_search: {
					type: 'boolean',
					description:
						'Whether to disable semantic search. When true, only keyword-based search is used. Defaults to false.',
				},
				as_user: {
					type: 'boolean',
					description:
						"Read with the person's own Slack sign-in (true) or the Corsair bot (false). Default: the person's when this connection has one.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				results: {
					type: 'object',
					properties: {
						messages: {
							type: 'array',
							items: {},
						},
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
	'auth.teamsList': () => ({
		id: 'auth.teamsList',
		method: 'auth.teams.list',
		token: 'both',
		defaultUser: true,
		scopes: {},
		csv: [],
		input: {
			type: 'object',
			properties: {
				limit: {
					type: 'integer',
					description:
						'The maximum number of workspaces to return. Must be a positive integer no larger than 1000. Example: 50.',
				},
				cursor: {
					type: 'string',
					description:
						'Set `cursor` to `next_cursor` returned by the previous call to list items in the next page. Example: 5c3e53d5.',
				},
				include_icon: {
					type: 'boolean',
					description:
						'Whether to return icon paths for each workspace. An icon path represents a URI pointing to the image signifying the workspace. Example: false.',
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
				teams: {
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
	'auth.test': () => ({
		id: 'auth.test',
		method: 'auth.test',
		token: 'both',
		defaultUser: true,
		scopes: {},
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
				url: {
					type: 'string',
				},
				team: {
					type: 'string',
				},
				user: {
					type: 'string',
				},
				team_id: {
					type: 'string',
				},
				user_id: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
	'bookmarks.add': () => ({
		id: 'bookmarks.add',
		method: 'bookmarks.add',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['bookmarks:write'],
			user: ['bookmarks:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					description: 'Title for the bookmark.',
				},
				type: {
					type: 'string',
					description:
						'Type of the bookmark: `link`, or `local_folder` to create a folder.',
				},
				channel_id: {
					type: 'string',
					description:
						'Channel to add bookmark in. Required for public channels.',
				},
				link: {
					type: 'string',
					description: 'Link to bookmark.',
				},
				emoji: {
					type: 'string',
					description: 'Emoji tag to apply to the link.',
				},
				entity_id: {
					type: 'string',
					description:
						'ID of the entity being bookmarked. Only applies to message and file types.',
				},
				access_level: {
					type: 'string',
					enum: ['read', 'write'],
					description:
						"The level that we are setting the file's permission to (read or write)",
				},
				parent_id: {
					type: 'string',
					description:
						'ID of the folder to add this link to. Must be a `local_folder` bookmark.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['title', 'type'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				bookmark: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						parent_id: {},
						channel_id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						link: {
							type: 'string',
						},
						emoji: {},
						icon_url: {},
						type: {
							type: 'string',
						},
						entity_id: {},
						rank: {
							type: 'string',
						},
						date_created: {
							type: 'number',
						},
						date_updated: {
							type: 'number',
						},
						last_updated_by_user_id: {
							type: 'string',
						},
						last_updated_by_team_id: {
							type: 'string',
						},
						shortcut_id: {
							type: 'string',
						},
						app_id: {
							type: 'string',
						},
						app_action_id: {
							type: 'string',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'bookmarks.edit': () => ({
		id: 'bookmarks.edit',
		method: 'bookmarks.edit',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['bookmarks:write'],
			user: ['bookmarks:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel_id: {
					type: 'string',
					description:
						'Channel to update bookmark in. Required for public channels.',
				},
				bookmark_id: {
					type: 'string',
					description: 'Bookmark to update. Required for public channels.',
				},
				title: {
					type: 'string',
					description: 'Title for the bookmark.',
				},
				link: {
					type: 'string',
					description: 'Link to bookmark.',
				},
				emoji: {
					type: 'string',
					description: 'Emoji tag to apply to the link.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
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
				bookmark: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						channel_id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						link: {
							type: 'string',
						},
						emoji: {
							type: 'string',
						},
						icon_url: {
							type: 'string',
						},
						type: {
							type: 'string',
						},
						entity_id: {},
						date_created: {
							type: 'number',
						},
						date_updated: {
							type: 'number',
						},
						rank: {
							type: 'string',
						},
						last_updated_by_user_id: {
							type: 'string',
						},
						last_updated_by_team_id: {
							type: 'string',
						},
						shortcut_id: {},
						app_id: {},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'bookmarks.list': () => ({
		id: 'bookmarks.list',
		method: 'bookmarks.list',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['bookmarks:read'],
			user: ['bookmarks:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel_id: {
					type: 'string',
					description:
						'Channel to list bookmarks in. Required for public channels.',
				},
				include_folders: {
					type: 'boolean',
					description: 'Set to `true` to include folders in the results.',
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
				bookmarks: {
					type: 'array',
					items: {
						type: 'object',
					},
				},
			},
			required: ['ok'],
		},
	}),
	'bookmarks.remove': () => ({
		id: 'bookmarks.remove',
		method: 'bookmarks.remove',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['bookmarks:write'],
			user: ['bookmarks:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel_id: {
					type: 'string',
					description:
						'Channel to remove bookmark. Required for public channels.',
				},
				bookmark_id: {
					type: 'string',
					description: 'Bookmark to remove. Required for public channels.',
				},
				quip_section_id: {
					type: 'string',
					description: 'Quip section ID to unbookmark',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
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
	'bots.get': () => ({
		id: 'bots.get',
		method: 'bots.info',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['users:read'],
			user: ['users:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				bot: {
					type: 'string',
					description: 'Bot user to get info on Example: B12345678.',
				},
				team_id: {
					type: 'string',
					description:
						'encoded team id or enterprise id where the bot exists, required if org token is used',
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
				bot: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						deleted: {
							type: 'boolean',
						},
						name: {
							type: 'string',
						},
						updated: {
							type: 'number',
						},
						app_id: {
							type: 'string',
						},
						user_id: {
							type: 'string',
						},
						icons: {
							type: 'object',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'calls.add': () => ({
		id: 'calls.add',
		method: 'calls.add',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['calls:write'],
			user: ['calls:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				external_unique_id: {
					type: 'string',
					description:
						'An ID supplied by the 3rd-party Call provider. It must be unique across all Calls from that service. Example: 025169F6-E37A-4E62-BB54-7F93A0FC4C1F.',
				},
				join_url: {
					type: 'string',
					description:
						'The URL required for a client to join the Call. Example: https://example.com/calls/1234567890.',
				},
				external_display_id: {
					type: 'string',
					description:
						'An optional, human-readable ID supplied by the 3rd-party Call provider. If supplied, this ID will be displayed in the Call object. Example: 705-292-868.',
				},
				desktop_app_join_url: {
					type: 'string',
					description:
						'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL. Example: callapp://join/1234567890.',
				},
				date_start: {
					type: 'integer',
					description:
						'Unix timestamp of the call start time Example: 1562002086.',
				},
				title: {
					type: 'string',
					description: 'The name of the Call. Example: Kimpossible sync up.',
				},
				created_by: {
					type: 'string',
					description:
						'The valid Slack user ID of the user who created this Call. When this method is called with a user token, the `created_by` field is optional and defaults to the authed user of the token. Otherwise, the field is required. Example: U1H77.',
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
						'The list of users to register as participants in the Call. Read more on how to specify users here.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['external_unique_id', 'join_url'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				call: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						date_start: {
							type: 'number',
						},
						external_unique_id: {
							type: 'string',
						},
						join_url: {
							type: 'string',
						},
						desktop_app_join_url: {
							type: 'string',
						},
						external_display_id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						users: {
							type: 'array',
							items: {},
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'calls.end': () => ({
		id: 'calls.end',
		method: 'calls.end',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['calls:write'],
			user: ['calls:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'`id` returned when registering the call using the `calls.add` method. Example: R0E69JAIF.',
				},
				duration: {
					type: 'integer',
					description: 'Call duration in seconds Example: 1800.',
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
	'calls.get': () => ({
		id: 'calls.get',
		method: 'calls.info',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['calls:read'],
			user: ['calls:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'`id` of the Call returned by the `calls.add` method. Example: R0E69JAIF.',
				},
				as_user: {
					type: 'boolean',
					description:
						"Read with the person's own Slack sign-in (true) or the Corsair bot (false). Default: the person's when this connection has one.",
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
				call: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						date_start: {
							type: 'number',
						},
						external_unique_id: {
							type: 'string',
						},
						join_url: {
							type: 'string',
						},
						desktop_app_join_url: {
							type: 'string',
						},
						external_display_id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						users: {
							type: 'array',
							items: {},
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'calls.participantsAdd': () => ({
		id: 'calls.participantsAdd',
		method: 'calls.participants.add',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['calls:write'],
			user: ['calls:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'`id` returned by the `calls.add` method. Example: R0E69JAIF.',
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
						'The list of users to add as participants in the Call. Read more on how to specify users here.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['id', 'users'],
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
	'calls.participantsRemove': () => ({
		id: 'calls.participantsRemove',
		method: 'calls.participants.remove',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['calls:write'],
			user: ['calls:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'`id` returned by the `calls.add` method. Example: R0E69JAIF.',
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
						'The list of users to remove as participants in the Call. Read more on how to specify users here.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['id', 'users'],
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
	'calls.update': () => ({
		id: 'calls.update',
		method: 'calls.update',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['calls:write'],
			user: ['calls:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'`id` returned by the `calls.add` method. Example: R0E69JAIF.',
				},
				title: {
					type: 'string',
					description:
						'The name of the Call. Example: Kimpossible sync up call.',
				},
				join_url: {
					type: 'string',
					description:
						'The URL required for a client to join the Call. Example: https://example.com/calls/0987654321.',
				},
				desktop_app_join_url: {
					type: 'string',
					description:
						'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL. Example: callapp://join/0987654321.',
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
				call: {
					type: 'object',
					properties: {
						id: {
							type: 'string',
						},
						date_start: {
							type: 'number',
						},
						external_unique_id: {
							type: 'string',
						},
						join_url: {
							type: 'string',
						},
						desktop_app_join_url: {
							type: 'string',
						},
						external_display_id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						users: {
							type: 'array',
							items: {},
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'canvases.accessDelete': () => ({
		id: 'canvases.accessDelete',
		method: 'canvases.access.delete',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['canvases:write'],
			user: ['canvases:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				canvas_id: {
					type: 'string',
					description: 'Encoded ID of the canvas Example: F1234ABCD.',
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
						'List of channels you wish to update access for _Minimum:_ `1` _Maximum:_ `1`',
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
						'List of users you wish to update access for _Minimum:_ `1` _Maximum:_ `1`',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['canvas_id'],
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
	'canvases.accessSet': () => ({
		id: 'canvases.accessSet',
		method: 'canvases.access.set',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['canvases:write'],
			user: ['canvases:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				canvas_id: {
					type: 'string',
					description: 'Encoded ID of the canvas Example: F1234ABCD.',
				},
				access_level: {
					type: 'string',
					enum: ['read', 'write', 'owner'],
					description: 'Desired level of access',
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
						'List of channels you wish to update access for. Can only be used if user\\_ids is not provided. _Minimum:_ `1` _Maximum:_ `20`',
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
						'List of users you wish to update access for. Can only be used if channel\\_ids is not provided. _Minimum:_ `1` _Maximum:_ `20`',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['canvas_id', 'access_level'],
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
	'canvases.create': () => ({
		id: 'canvases.create',
		method: 'canvases.create',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['canvases:write'],
			user: ['canvases:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				title: {
					type: 'string',
					description:
						'Title of the newly created canvas Example: Your Brilliant Title.',
				},
				document_content: {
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
						'Structure describing the type and value of the content to create. The markdown content is limited to 1 MiB (1,048,576 characters).',
				},
				channel_id: {
					type: 'string',
					description:
						'Channel ID of the channel the canvas will be tabbed in. This is a required field for free teams.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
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
				canvas_id: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
	'canvases.delete': () => ({
		id: 'canvases.delete',
		method: 'canvases.delete',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['canvases:write'],
			user: ['canvases:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				canvas_id: {
					type: 'string',
					description: 'Encoded ID of the canvas Example: F1234ABCD.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['canvas_id'],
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
	'canvases.edit': () => ({
		id: 'canvases.edit',
		method: 'canvases.edit',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['canvases:write'],
			user: ['canvases:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				canvas_id: {
					type: 'string',
					description: 'Encoded ID of the canvas Example: F1234ABCD.',
				},
				changes: {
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
						'List of changes to apply on the specified canvas. The markdown content of each change is limited to 1 MiB (1,048,576 characters). _Minimum:_ `1` _Maximum:_ `1`',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['canvas_id', 'changes'],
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
	'canvases.getContent': () => ({
		id: 'canvases.getContent',
		method: 'canvases.getContent',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['canvases:read'],
			user: ['canvases:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				canvas_id: {
					type: 'string',
					description: 'Encoded ID of the canvas Example: F1234ABCD.',
				},
				content_type: {
					type: 'string',
					enum: ['html', 'markdown'],
					description:
						'Format in which to return the canvas content. Defaults to markdown. Example: markdown.',
				},
				as_user: {
					type: 'boolean',
					description:
						"Read with the person's own Slack sign-in (true) or the Corsair bot (false). Default: the person's when this connection has one.",
				},
			},
			required: ['canvas_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				content: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
	'canvases.findSections': () => ({
		id: 'canvases.findSections',
		method: 'canvases.sections.lookup',
		token: 'both',
		defaultUser: true,
		scopes: {
			bot: ['canvases:read'],
			user: ['canvases:read'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				canvas_id: {
					type: 'string',
					description: 'Encoded ID of the canvas Example: F1234ABCD.',
				},
				criteria: {
					anyOf: [
						{
							type: 'object',
							additionalProperties: {},
						},
						{
							type: 'string',
						},
					],
					description: 'Filtering criteria',
				},
				as_user: {
					type: 'boolean',
					description:
						"Read with the person's own Slack sign-in (true) or the Corsair bot (false). Default: the person's when this connection has one.",
				},
			},
			required: ['canvas_id', 'criteria'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				sections: {
					type: 'array',
					items: {
						type: 'object',
					},
				},
			},
			required: ['ok'],
		},
	}),
	'messages.deleteScheduled': () => ({
		id: 'messages.deleteScheduled',
		method: 'chat.deleteScheduledMessage',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['chat:write'],
			user: ['chat:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel: {
					type: 'string',
					description:
						'The channel the scheduled\\_message is posting to Example: C123456789.',
				},
				scheduled_message_id: {
					type: 'string',
					description:
						'`scheduled_message_id` returned from call to chat.scheduleMessage Example: Q1234ABCD.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['channel', 'scheduled_message_id'],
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
	'messages.postMeMessage': () => ({
		id: 'messages.postMeMessage',
		method: 'chat.meMessage',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['chat:write'],
			user: ['chat:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel: {
					type: 'string',
					description:
						'Channel to send message to. Can be a public channel, private group or IM channel. Can be an encoded ID, or a name.',
				},
				text: {
					type: 'string',
					description: 'Text of the message to send. Example: Hello world.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['channel', 'text'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				channel: {
					type: 'string',
				},
				ts: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
	'messages.postEphemeral': () => ({
		id: 'messages.postEphemeral',
		method: 'chat.postEphemeral',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['chat:write'],
			user: ['chat:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel: {
					type: 'string',
					description:
						'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name.',
				},
				user: {
					type: 'string',
					description:
						'`id` of the user who will receive the ephemeral message. The user should be in the channel specified by the `channel` argument. Example: U0BPQUNTA.',
				},
				attachments: {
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
						'A JSON-based array of structured attachments, presented as a URL-encoded string.',
				},
				blocks: {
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
						'A JSON-based array of structured blocks, presented as a URL-encoded string.',
				},
				icon_emoji: {
					type: 'string',
					description:
						'Emoji to use as the icon for this message. Overrides `icon_url`. Example: :chart_with_upwards_trend:.',
				},
				icon_url: {
					type: 'string',
					description:
						'URL to an image to use as the icon for this message. Example: http://lorempixel.com/48/48.',
				},
				link_names: {
					type: 'boolean',
					description:
						'Find and link channel names and usernames. Example: true.',
				},
				markdown_text: {
					type: 'string',
					description:
						'Accepts message text formatted in markdown. This argument should not be used in conjunction with `blocks` or `text`. Limit this field to 12,000 characters. Example: **This is bold text**.',
				},
				metadata: {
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
						'JSON object with an `entities` array of work object entity metadata, presented as a URL-encoded string. Only entity metadata is supported: ephemeral messages are not persisted and never dispatch `message_metadata_*` events, so `event_type`/`event_payload` message metadata is ignored here. Each entity requires `entity_type`, `entity_payload`, `external_ref`, and `url`.',
				},
				parse: {
					type: 'string',
					enum: ['none', 'full', 'mrkdwn', 'false'],
					description:
						'Change how messages are treated. Defaults to `none`. See below. Example: full.',
				},
				text: {
					type: 'string',
					description:
						'How this field works and whether it is required depends on other fields you use in your API call. See below for more detail. Example: Hello world.',
				},
				thread_ts: {
					type: 'string',
					description:
						"Provide another message's `ts` value to post this message in a thread. Avoid using a reply's `ts` value; use its parent's value instead. Ephemeral messages in threads are only shown if there is already an active thread.",
				},
				username: {
					type: 'string',
					description: "Set your bot's user name. Example: My Bot.",
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['channel', 'user'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				message_ts: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
	'messages.schedule': () => ({
		id: 'messages.schedule',
		method: 'chat.scheduleMessage',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['chat:write'],
			user: ['chat:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel: {
					type: 'string',
					description:
						'Channel, private group, or DM channel to send message to. Can be an encoded ID, or a name. See below for more details.',
				},
				post_at: {
					type: 'integer',
					description:
						'Unix timestamp representing the future time the message should post to Slack. Example: 299876400.',
				},
				attachments: {
					type: 'string',
					description:
						'A JSON-based array of structured attachments, presented as a URL-encoded string. Example: [{"pretext": "pre-hello", "text": "text-world"}].',
				},
				blocks: {
					type: 'string',
					description:
						'A JSON-based array of structured blocks, presented as a URL-encoded string.',
				},
				link_names: {
					type: 'boolean',
					description:
						'Find and link user groups. No longer supports linking individual users; use syntax shown in Mentioning Users instead. Example: true.',
				},
				markdown_text: {
					type: 'string',
					description:
						'Accepts message text formatted in markdown. This argument should not be used in conjunction with `blocks` or `text`. Limit this field to 12,000 characters. Example: **This is bold text**.',
				},
				parse: {
					type: 'string',
					enum: ['none', 'full'],
					description:
						'Change how messages are treated. See chat.postMessage. Example: full.',
				},
				reply_broadcast: {
					type: 'boolean',
					description:
						'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`. Example: true.',
				},
				text: {
					type: 'string',
					description:
						'How this field works and whether it is required depends on other fields you use in your API call. See below for more detail. Example: Hello world.',
				},
				thread_ts: {
					type: 'string',
					description:
						"Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
				},
				unfurl_links: {
					type: 'boolean',
					description:
						'Pass true to enable unfurling of primarily text-based content. Example: true.',
				},
				unfurl_media: {
					type: 'boolean',
					description:
						'Pass false to disable unfurling of media content. Example: false.',
				},
				metadata: {
					type: 'string',
					description:
						'JSON object with event\\_type and event\\_payload fields, presented as a URL-encoded string. Metadata you post to Slack is accessible to any app or user who is a member of that workspace.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['channel', 'post_at'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				channel: {
					type: 'string',
				},
				scheduled_message_id: {
					type: 'string',
				},
				post_at: {
					type: 'string',
				},
				message: {
					type: 'object',
					properties: {
						text: {
							type: 'string',
						},
						username: {
							type: 'string',
						},
						bot_id: {
							type: 'string',
						},
						attachments: {
							type: 'array',
							items: {},
						},
						type: {
							type: 'string',
						},
						subtype: {
							type: 'string',
						},
					},
				},
			},
			required: ['ok'],
		},
	}),
	'messages.listScheduled': () => ({
		id: 'messages.listScheduled',
		method: 'chat.scheduledMessages.list',
		token: 'both',
		defaultUser: false,
		scopes: {},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel: {
					type: 'string',
					description:
						'The channel of the scheduled messages Example: C123456789.',
				},
				cursor: {
					type: 'string',
					description:
						'For pagination purposes, this is the `cursor` value returned from a previous call to `chat.scheduledmessages.list` indicating where you want to start this call from. Example: dXNlcjpVMDYxTkZUVDI=.',
				},
				latest: {
					type: 'string',
					description:
						'A Unix timestamp of the latest value in the time range Example: 1562137200.',
				},
				limit: {
					type: 'integer',
					description:
						'Maximum number of original entries to return. Example: 100.',
				},
				oldest: {
					type: 'string',
					description:
						'A Unix timestamp of the oldest value in the time range Example: 1562137200.',
				},
				team_id: {
					type: 'string',
					description:
						'encoded team id to list channels in, required if org token is used',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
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
				scheduled_messages: {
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
	'channels.acceptSharedInvite': () => ({
		id: 'channels.acceptSharedInvite',
		method: 'conversations.acceptSharedInvite',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['conversations.connect:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel_name: {
					type: 'string',
					description:
						'Name of the channel. If the channel does not exist already in your workspace, this name is the one that the channel will take. Example: puppies-r-us.',
				},
				is_private: {
					type: 'boolean',
					description: 'Whether the channel should be private. Example: true.',
				},
				free_trial_accepted: {
					type: 'boolean',
					description:
						"Whether you'd like to use your workspace's free trial to begin using Slack Connect.",
				},
				invite_id: {
					type: 'string',
					description:
						'ID of the invite that you’d like to accept. Must provide either `invite_id` or `channel_id`. See the `shared_channel_invite_received` event payload for more details on how to retrieve the ID of the invitation.',
				},
				channel_id: {
					type: 'string',
					description:
						"ID of the channel that you'd like to accept. Must provide either `invite_id` or `channel_id`.",
				},
				team_id: {
					type: 'string',
					description:
						'The ID of the workspace to accept the channel in. If an org-level token is used to call this method, the `team_id` argument is required.',
				},
			},
			required: ['channel_name'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				implicit_approval: {
					type: 'boolean',
				},
				channel_id: {
					type: 'string',
				},
				invite_id: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
	'channels.approveSharedInvite': () => ({
		id: 'channels.approveSharedInvite',
		method: 'conversations.approveSharedInvite',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['conversations.connect:manage'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				invite_id: {
					type: 'string',
					description: 'ID of the shared channel invite to approve',
				},
				target_team: {
					type: 'string',
					description:
						'The team or enterprise ID of the receiving party involved in the invitation you are approving',
				},
			},
			required: ['invite_id'],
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
	'channels.createCanvas': () => ({
		id: 'channels.createCanvas',
		method: 'conversations.canvases.create',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: ['canvases:write'],
			user: ['canvases:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel_id: {
					type: 'string',
					description:
						'Channel ID of the channel the canvas will be tabbed in.',
				},
				document_content: {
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
						'Structure describing the type and value of the content to create. The markdown content is limited to 1 MiB (1,048,576 characters).',
				},
				title: {
					type: 'string',
					description:
						'Title of the newly created canvas Example: The Coolest Title Ever.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['channel_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				canvas_id: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
	'channels.declineSharedInvite': () => ({
		id: 'channels.declineSharedInvite',
		method: 'conversations.declineSharedInvite',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['conversations.connect:manage'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				invite_id: {
					type: 'string',
					description:
						'ID of the Slack Connect invite to decline. Subscribe to the `shared_channel_invite_accepted` event to receive IDs of Slack Connect channel invites that have been accepted and are awaiting approval.',
				},
				target_team: {
					type: 'string',
					description:
						'The team or enterprise id of the other party involved in the invitation you are declining',
				},
			},
			required: ['invite_id'],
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
	'channels.externalInvitePermissionsSet': () => ({
		id: 'channels.externalInvitePermissionsSet',
		method: 'conversations.externalInvitePermissions.set',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['conversations.connect:manage'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel: {
					type: 'string',
					description:
						'The channel ID to change external invite permissions for Example: C123456.',
				},
				target_team: {
					type: 'string',
					description:
						'The encoded team ID of the target team. Must be in the specified channel. Example: T726G27TT.',
				},
				action: {
					type: 'string',
					enum: ['upgrade', 'downgrade'],
					description:
						'Type of action to be taken: upgrade or downgrade Example: upgrade.',
				},
			},
			required: ['channel', 'target_team', 'action'],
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
	'channels.inviteShared': () => ({
		id: 'channels.inviteShared',
		method: 'conversations.inviteShared',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['conversations.connect:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel: {
					type: 'string',
					description:
						"ID of the channel on your team that you'd like to share",
				},
				emails: {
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
						'Optional email to receive this invite. Either `emails` or `user_ids` must be provided. Only one email or one user ID may be invited at a time.',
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
						'Optional user\\_id to receive this invite. Either `emails` or `user_ids` must be provided. Only one email or one user ID may be invited at a time.',
				},
				external_limited: {
					type: 'boolean',
					description:
						'Optional boolean on whether invite is to an external limited member. Defaults to `true`.',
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
				invite_id: {
					type: 'string',
				},
				is_legacy_shared_channel: {
					type: 'boolean',
				},
			},
			required: ['ok'],
		},
	}),
	'channels.listConnectInvites': () => ({
		id: 'channels.listConnectInvites',
		method: 'conversations.listConnectInvites',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['conversations.connect:manage'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				team_id: {
					type: 'string',
					description:
						'Encoded team id for the workspace to retrieve invites for, required if org token is used',
				},
				count: {
					type: 'integer',
					description: 'Maximum number of invites to return',
				},
				cursor: {
					type: 'string',
					description:
						'Set to `next_cursor` returned by previous call to list items in subsequent page Example: 5c3e53d5.',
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
	'channels.markRead': () => ({
		id: 'channels.markRead',
		method: 'conversations.mark',
		token: 'both',
		defaultUser: false,
		scopes: {
			bot: [
				'groups:write',
				'im:write',
				'mpim:write',
				'channels:write',
				'channels:manage',
			],
			user: ['groups:write', 'im:write', 'mpim:write', 'channels:write'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				channel: {
					type: 'string',
					description:
						'Channel or conversation to set the read cursor for. Example: C012345678.',
				},
				ts: {
					type: 'string',
					description:
						'Unique identifier of message you want marked as most recently seen in this conversation. Example: 1593473566.000200.',
				},
				as_user: {
					type: 'boolean',
					description:
						'Act as the person with their own Slack sign-in instead of the Corsair bot. Default false: the bot acts.',
				},
			},
			required: ['channel', 'ts'],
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
	'channels.requestSharedInviteApprove': () => ({
		id: 'channels.requestSharedInviteApprove',
		method: 'conversations.requestSharedInvite.approve',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['conversations.connect:manage'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				invite_id: {
					type: 'string',
					description: 'ID of the requested shared channel invite to approve.',
				},
				is_external_limited: {
					type: 'boolean',
					description:
						'Optional boolean on whether the invited team will have post-only permissions in the channel. Will override the value on the requested invite.',
				},
				channel_id: {
					type: 'string',
					description:
						'Optional channel\\_id to which external user will be invited to. Will override the value on the requested invite.',
				},
				message: {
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
						'Object describing the text to send along with the invite. If this object is specified, both `text` and `is_override` are required properties. If `is_override` is set to `true`, `text` will override the original invitation message. Otherwise, `text` will be appended to the original invitation message. The total length of the message cannot exceed 560 characters.',
				},
			},
			required: ['invite_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				invite_id: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
	'channels.requestSharedInviteDeny': () => ({
		id: 'channels.requestSharedInviteDeny',
		method: 'conversations.requestSharedInvite.deny',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['conversations.connect:manage'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				invite_id: {
					type: 'string',
					description: 'ID of the requested shared channel invite to deny.',
				},
				message: {
					type: 'string',
					description:
						'Optional message explaining why the request to invite was denied.',
				},
			},
			required: ['invite_id'],
		},
		output: {
			type: 'object',
			properties: {
				ok: {
					type: 'boolean',
				},
				invite_id: {
					type: 'string',
				},
			},
			required: ['ok'],
		},
	}),
	'channels.requestSharedInviteList': () => ({
		id: 'channels.requestSharedInviteList',
		method: 'conversations.requestSharedInvite.list',
		token: 'bot',
		defaultUser: false,
		scopes: {
			bot: ['conversations.connect:manage'],
		},
		csv: [],
		input: {
			type: 'object',
			properties: {
				user_id: {
					type: 'string',
					description:
						'Optional filter to return invitation requests for the inviting user.',
				},
				include_expired: {
					type: 'boolean',
					description:
						'When true expired invitation requests will be returned, otherwise they will be excluded',
				},
				include_approved: {
					type: 'boolean',
					description:
						'When true approved invitation requests will be returned, otherwise they will be excluded',
				},
				include_denied: {
					type: 'boolean',
					description:
						'When true denied invitation requests will be returned, otherwise they will be excluded',
				},
				invite_ids: {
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
						'An optional list of invitation ids to look up _Minimum:_ `1` _Maximum:_ `1000`',
				},
				limit: {
					type: 'integer',
					description:
						'The number of items to return. Must be between 1 - 1000 (inclusive).',
				},
				cursor: {
					type: 'string',
					description:
						"Paginate through collections of data by setting the `cursor` parameter to a `next_cursor` attribute returned by a previous request's `response_metadata`. See pagination for more detail. Example: bG9nX2lkOjc5NjQ1NA==.",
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
				invite_requests: {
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
	'dnd.endDnd': () => ({
		id: 'dnd.endDnd',
		method: 'dnd.endDnd',
		token: 'user',
		defaultUser: true,
		scopes: {
			user: ['dnd:write'],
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
	'dnd.endSnooze': () => ({
		id: 'dnd.endSnooze',
		method: 'dnd.endSnooze',
		token: 'user',
		defaultUser: true,
		scopes: {
			user: ['dnd:write'],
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
	'dnd.get': () => ({
		id: 'dnd.get',
		method: 'dnd.info',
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
				user: {
					type: 'string',
					description:
						'User to fetch status for (defaults to current user) Example: U1234.',
				},
				team_id: {
					type: 'string',
					description:
						'Encoded team id where passed in user param belongs, required if org token is used. If no user param is passed, then a team which has access to the app should be passed',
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
};
