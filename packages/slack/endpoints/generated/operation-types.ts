// Generated from docs.slack.dev method reference (2026-12-05). Run the Slack generator (corsair-brain kits/plugin-gen/slack) to update.
export type SlackOperationInputs = {
	'messages.searchRealTime': {
		query: string;
		action_token?: string;
		channel_types?: 'public_channel' | 'private_channel' | 'mpim' | 'im';
		content_types?: 'messages' | 'files' | 'enterprise' | 'channels' | 'users';
		include_bots?: boolean;
		include_deleted_users?: boolean;
		before?: number;
		after?: number;
		include_context_messages?: boolean;
		context_channel_id?: string;
		cursor?: string;
		limit?: number;
		sort?: 'score' | 'timestamp';
		sort_dir?: 'asc' | 'desc';
		include_message_blocks?: boolean;
		highlight?: boolean;
		term_clauses?: unknown[] | string;
		modifiers?: string;
		include_archived_channels?: boolean;
		disable_semantic_search?: boolean;
		as_user?: boolean;
	};
	'auth.teamsList': {
		limit?: number;
		cursor?: string;
		include_icon?: boolean;
		as_user?: boolean;
	};
	'auth.test': {
		as_user?: boolean;
	};
	'bookmarks.add': {
		title: string;
		type: string;
		channel_id?: string;
		link?: string;
		emoji?: string;
		entity_id?: string;
		access_level?: 'read' | 'write';
		parent_id?: string;
		as_user?: boolean;
	};
	'bookmarks.edit': {
		channel_id?: string;
		bookmark_id?: string;
		title?: string;
		link?: string;
		emoji?: string;
		as_user?: boolean;
	};
	'bookmarks.list': {
		channel_id?: string;
		include_folders?: boolean;
		as_user?: boolean;
	};
	'bookmarks.remove': {
		channel_id?: string;
		bookmark_id?: string;
		quip_section_id?: string;
		as_user?: boolean;
	};
	'bots.get': {
		bot?: string;
		team_id?: string;
		as_user?: boolean;
	};
	'calls.add': {
		external_unique_id: string;
		join_url: string;
		external_display_id?: string;
		desktop_app_join_url?: string;
		date_start?: number;
		title?: string;
		created_by?: string;
		users?: unknown[] | string;
		as_user?: boolean;
	};
	'calls.end': {
		id: string;
		duration?: number;
		as_user?: boolean;
	};
	'calls.get': {
		id: string;
		as_user?: boolean;
	};
	'calls.participantsAdd': {
		id: string;
		users: unknown[] | string;
		as_user?: boolean;
	};
	'calls.participantsRemove': {
		id: string;
		users: unknown[] | string;
		as_user?: boolean;
	};
	'calls.update': {
		id: string;
		title?: string;
		join_url?: string;
		desktop_app_join_url?: string;
		as_user?: boolean;
	};
	'canvases.accessDelete': {
		canvas_id: string;
		channel_ids?: unknown[] | string;
		user_ids?: unknown[] | string;
		as_user?: boolean;
	};
	'canvases.accessSet': {
		canvas_id: string;
		access_level: 'read' | 'write' | 'owner';
		channel_ids?: unknown[] | string;
		user_ids?: unknown[] | string;
		as_user?: boolean;
	};
	'canvases.create': {
		title?: string;
		document_content?: Record<string, unknown> | string;
		channel_id?: string;
		as_user?: boolean;
	};
	'canvases.delete': {
		canvas_id: string;
		as_user?: boolean;
	};
	'canvases.edit': {
		canvas_id: string;
		changes: unknown[] | string;
		as_user?: boolean;
	};
	'canvases.getContent': {
		canvas_id: string;
		content_type?: 'html' | 'markdown';
		as_user?: boolean;
	};
	'canvases.findSections': {
		canvas_id: string;
		criteria: Record<string, unknown> | string;
		as_user?: boolean;
	};
	'messages.deleteScheduled': {
		channel: string;
		scheduled_message_id: string;
		as_user?: boolean;
	};
	'messages.postMeMessage': {
		channel: string;
		text: string;
		as_user?: boolean;
	};
	'messages.postEphemeral': {
		channel: string;
		user: string;
		attachments?: unknown[] | string;
		blocks?: unknown[] | string;
		icon_emoji?: string;
		icon_url?: string;
		link_names?: boolean;
		markdown_text?: string;
		metadata?: Record<string, unknown> | string;
		parse?: 'none' | 'full' | 'mrkdwn' | 'false';
		text?: string;
		thread_ts?: string;
		username?: string;
		as_user?: boolean;
	};
	'messages.schedule': {
		channel: string;
		post_at: number;
		attachments?: string;
		blocks?: string;
		link_names?: boolean;
		markdown_text?: string;
		parse?: 'none' | 'full';
		reply_broadcast?: boolean;
		text?: string;
		thread_ts?: string;
		unfurl_links?: boolean;
		unfurl_media?: boolean;
		metadata?: string;
		as_user?: boolean;
	};
	'messages.listScheduled': {
		channel?: string;
		cursor?: string;
		latest?: string;
		limit?: number;
		oldest?: string;
		team_id?: string;
		as_user?: boolean;
	};
	'channels.acceptSharedInvite': {
		channel_name: string;
		is_private?: boolean;
		free_trial_accepted?: boolean;
		invite_id?: string;
		channel_id?: string;
		team_id?: string;
	};
	'channels.approveSharedInvite': {
		invite_id: string;
		target_team?: string;
	};
	'channels.createCanvas': {
		channel_id: string;
		document_content?: Record<string, unknown> | string;
		title?: string;
		as_user?: boolean;
	};
	'channels.declineSharedInvite': {
		invite_id: string;
		target_team?: string;
	};
	'channels.externalInvitePermissionsSet': {
		channel: string;
		target_team: string;
		action: 'upgrade' | 'downgrade';
	};
	'channels.inviteShared': {
		channel: string;
		emails?: unknown[] | string;
		user_ids?: unknown[] | string;
		external_limited?: boolean;
	};
	'channels.listConnectInvites': {
		team_id?: string;
		count?: number;
		cursor?: string;
	};
	'channels.markRead': {
		channel: string;
		ts: string;
		as_user?: boolean;
	};
	'channels.requestSharedInviteApprove': {
		invite_id: string;
		is_external_limited?: boolean;
		channel_id?: string;
		message?: Record<string, unknown> | string;
	};
	'channels.requestSharedInviteDeny': {
		invite_id: string;
		message?: string;
	};
	'channels.requestSharedInviteList': {
		user_id?: string;
		include_expired?: boolean;
		include_approved?: boolean;
		include_denied?: boolean;
		invite_ids?: unknown[] | string;
		limit?: number;
		cursor?: string;
	};
	'dnd.endDnd': Record<string, unknown>;
	'dnd.endSnooze': Record<string, unknown>;
	'dnd.get': {
		user?: string;
		team_id?: string;
		as_user?: boolean;
	};
	'dnd.setSnooze': {
		num_minutes: string | number;
	};
	'dnd.getTeam': {
		users: string;
		team_id?: string;
		as_user?: boolean;
	};
	'emoji.list': {
		include_categories?: boolean;
		as_user?: boolean;
	};
	'files.commentsDelete': {
		file: string;
		id: string;
		as_user?: boolean;
	};
	'files.delete': {
		file: string;
		as_user?: boolean;
	};
	'files.remoteAdd': {
		external_id: string | number;
		external_url: string;
		title: string;
		filetype?: string;
	};
	'files.remoteGet': {
		external_id?: string | number;
		file?: string;
		as_user?: boolean;
	};
	'files.remoteList': {
		channel?: string;
		cursor?: string;
		limit?: number;
		ts_from?: string;
		ts_to?: string;
		as_user?: boolean;
	};
	'files.remoteRemove': {
		external_id?: string | number;
		file?: string;
	};
	'files.remoteShare': {
		channels: string;
		external_id?: string | number;
		file?: string;
		as_user?: boolean;
	};
	'files.remoteUpdate': {
		external_id?: string | number;
		external_url?: string;
		file?: string;
		filetype?: string;
		title?: string;
	};
	'files.revokePublicURL': {
		file: string;
		as_user?: boolean;
	};
	'files.sharedPublicURL': {
		file: string;
	};
	'pins.add': {
		channel: string;
		timestamp?: string;
		as_user?: boolean;
	};
	'pins.list': {
		channel: string;
		as_user?: boolean;
	};
	'pins.remove': {
		channel: string;
		timestamp?: string;
		as_user?: boolean;
	};
	'reactions.list': {
		user?: string;
		full?: boolean;
		count?: number;
		page?: number;
		cursor?: string;
		limit?: number;
		team_id?: string;
		as_user?: boolean;
	};
	'reminders.add': {
		text: string;
		time: string | number;
		user?: string;
		team_id?: string;
		recurrence?: Record<string, unknown> | string;
	};
	'messages.searchAll': {
		query: string;
		count?: number;
		highlight?: boolean;
		page?: number;
		sort?: string;
		sort_dir?: 'asc' | 'desc';
		team_id?: string;
	};
	'files.search': {
		query: string;
		count?: number;
		highlight?: boolean;
		page?: number;
		sort?: string;
		sort_dir?: 'asc' | 'desc';
		team_id?: string;
	};
	'lists.accessDelete': {
		list_id: string;
		channel_ids?: unknown[] | string;
		user_ids?: unknown[] | string;
		as_user?: boolean;
	};
	'lists.accessSet': {
		list_id: string;
		access_level: string;
		channel_ids?: unknown[] | string;
		user_ids?: unknown[] | string;
		as_user?: boolean;
	};
	'lists.create': {
		name: string;
		description_blocks?: unknown[] | string;
		schema?: unknown[] | string;
		copy_from_list_id?: string;
		include_copied_list_records?: boolean;
		todo_mode?: boolean;
		as_user?: boolean;
	};
	'lists.downloadGet': {
		list_id: string;
		job_id: string;
		format?: string;
		include_threads?: boolean;
		include_attachments?: boolean;
		include_archived?: boolean;
		as_user?: boolean;
	};
	'lists.downloadStart': {
		list_id: string;
		include_archived?: boolean;
		format?: string;
		include_threads?: boolean;
		include_attachments?: boolean;
		as_user?: boolean;
	};
	'lists.itemsCreate': {
		list_id: string;
		duplicated_item_id?: string;
		parent_item_id?: string;
		initial_fields?: unknown[] | string;
		as_user?: boolean;
	};
	'lists.itemsDelete': {
		list_id: string;
		id: string;
		as_user?: boolean;
	};
	'lists.itemsDeleteMultiple': {
		list_id: string;
		ids: unknown[] | string;
		as_user?: boolean;
	};
	'lists.itemsGet': {
		list_id: string;
		id: string;
		include_is_subscribed?: boolean;
		as_user?: boolean;
	};
	'lists.itemsList': {
		list_id: string;
		limit?: number;
		cursor?: string;
		archived?: boolean;
		include_list?: boolean;
		view_id?: string;
		as_user?: boolean;
	};
	'lists.itemsUpdate': {
		list_id: string;
		cells: unknown[] | string;
		as_user?: boolean;
	};
	'lists.update': {
		id: string;
		name?: string;
		description_blocks?: unknown[] | string;
		todo_mode?: boolean;
		as_user?: boolean;
	};
	'team.accessLogs': {
		before?: 'now';
		count?: string;
		page?: string;
		cursor?: string;
		limit?: number;
		team_id?: string;
	};
	'team.billableInfo': {
		cursor?: string;
		limit?: number;
		user?: string;
		team_id?: string;
	};
	'team.billingInfo': {
		as_user?: boolean;
	};
	'team.externalTeamsDisconnect': {
		target_team: string;
	};
	'team.externalTeamsList': {
		limit?: number;
		cursor?: string;
		sort_field?: 'team_name' | 'last_active_timestamp' | 'connection_status';
		sort_direction?: 'asc' | 'desc';
		slack_connect_pref_filter?:
			| 'approved_orgs_only'
			| 'allow_sc_file_uploads'
			| 'profile_visibility'
			| 'away_team_sc_invite_permissions'
			| 'accept_sc_invites'
			| 'sc_mpdm_to_private'
			| 'external_awareness_context_bar'
			| 'interact_with_externally_owned_workflows'
			| 'external_teams_interact_with_locally_owned_workflows';
		workspace_filter?: unknown[] | string;
		connection_status_filter?:
			| 'CONNECTED'
			| 'DISCONNECTED'
			| 'BLOCKED'
			| 'IN_REVIEW';
	};
	'team.get': {
		domain?: string;
		team?: string;
		include_slackbot_availability?: boolean;
		as_user?: boolean;
	};
	'team.integrationLogs': {
		app_id?: string;
		change_type?: 'added' | 'removed' | 'enabled' | 'disabled' | 'updated';
		count?: string;
		page?: string;
		service_id?: string;
		team_id?: string;
		user?: string;
	};
	'team.preferencesList': {
		as_user?: boolean;
	};
	'team.getProfile': {
		visibility?: 'all' | 'visible' | 'hidden';
		as_user?: boolean;
	};
	'userGroups.listUsers': {
		usergroup: string;
		include_disabled?: boolean;
		team_id?: string;
		as_user?: boolean;
	};
	'userGroups.setUsers': {
		usergroup: string;
		users: unknown[] | string;
		include_count?: boolean;
		team_id?: string;
		additional_channels?: unknown[] | string;
		is_shared?: boolean;
		as_user?: boolean;
	};
	'users.deletePhoto': Record<string, unknown>;
	'users.discoverableContactsLookup': {
		email: string;
	};
	'users.getByEmail': {
		email: string;
		as_user?: boolean;
	};
	'users.setPresence': {
		presence: 'auto' | 'away';
		as_user?: boolean;
	};
	'workflows.featuredAdd': {
		channel_id: string;
		trigger_ids: unknown[] | string;
		as_user?: boolean;
	};
	'workflows.featuredList': {
		channel_ids: unknown[] | string;
		as_user?: boolean;
	};
	'workflows.featuredRemove': {
		channel_id: string;
		trigger_ids: unknown[] | string;
		as_user?: boolean;
	};
	'workflows.featuredSet': {
		channel_id: string;
		trigger_ids: unknown[] | string;
		as_user?: boolean;
	};
	'workflows.triggersPermissionsAdd': {
		trigger_id: string;
		user_ids?: unknown[] | string;
		channel_ids?: unknown[] | string;
		team_ids?: unknown[] | string;
		org_ids?: unknown[] | string;
	};
	'workflows.triggersPermissionsList': {
		trigger_id: string;
	};
	'workflows.triggersPermissionsRemove': {
		trigger_id: string;
		user_ids?: unknown[] | string;
		channel_ids?: unknown[] | string;
		team_ids?: unknown[] | string;
		org_ids?: unknown[] | string;
	};
	'workflows.triggersPermissionsSet': {
		trigger_id: string;
		permission_type: 'everyone' | 'app_collaborators' | 'named_entities';
		user_ids?: unknown[] | string;
		channel_ids?: unknown[] | string;
		team_ids?: unknown[] | string;
		org_ids?: unknown[] | string;
	};
};

// Shapes from the examples on docs.slack.dev; Slack sends more fields than these.
export type SlackOperationOutputs = {
	'messages.searchRealTime': {
		ok: boolean;
		results?: {
			messages?: unknown[];
		};
		response_metadata?: {
			next_cursor?: string;
		};
		[key: string]: unknown;
	};
	'auth.teamsList': {
		ok: boolean;
		teams?: Record<string, unknown>[];
		response_metadata?: {
			next_cursor?: string;
		};
		[key: string]: unknown;
	};
	'auth.test': {
		ok: boolean;
		url?: string;
		team?: string;
		user?: string;
		team_id?: string;
		user_id?: string;
		[key: string]: unknown;
	};
	'bookmarks.add': {
		ok: boolean;
		bookmark?: {
			id?: string;
			parent_id?: unknown;
			channel_id?: string;
			title?: string;
			link?: string;
			emoji?: unknown;
			icon_url?: unknown;
			type?: string;
			entity_id?: unknown;
			rank?: string;
			date_created?: number;
			date_updated?: number;
			last_updated_by_user_id?: string;
			last_updated_by_team_id?: string;
			shortcut_id?: string;
			app_id?: string;
			app_action_id?: string;
		};
		[key: string]: unknown;
	};
	'bookmarks.edit': {
		ok: boolean;
		bookmark?: {
			id?: string;
			channel_id?: string;
			title?: string;
			link?: string;
			emoji?: string;
			icon_url?: string;
			type?: string;
			entity_id?: unknown;
			date_created?: number;
			date_updated?: number;
			rank?: string;
			last_updated_by_user_id?: string;
			last_updated_by_team_id?: string;
			shortcut_id?: unknown;
			app_id?: unknown;
		};
		[key: string]: unknown;
	};
	'bookmarks.list': {
		ok: boolean;
		bookmarks?: Record<string, unknown>[];
		[key: string]: unknown;
	};
	'bookmarks.remove': {
		ok: boolean;
		[key: string]: unknown;
	};
	'bots.get': {
		ok: boolean;
		bot?: {
			id?: string;
			deleted?: boolean;
			name?: string;
			updated?: number;
			app_id?: string;
			user_id?: string;
			icons?: Record<string, unknown>;
		};
		[key: string]: unknown;
	};
	'calls.add': {
		ok: boolean;
		call?: {
			id?: string;
			date_start?: number;
			external_unique_id?: string;
			join_url?: string;
			desktop_app_join_url?: string;
			external_display_id?: string;
			title?: string;
			users?: unknown[];
		};
		[key: string]: unknown;
	};
	'calls.end': {
		ok: boolean;
		[key: string]: unknown;
	};
	'calls.get': {
		ok: boolean;
		call?: {
			id?: string;
			date_start?: number;
			external_unique_id?: string;
			join_url?: string;
			desktop_app_join_url?: string;
			external_display_id?: string;
			title?: string;
			users?: unknown[];
		};
		[key: string]: unknown;
	};
	'calls.participantsAdd': {
		ok: boolean;
		[key: string]: unknown;
	};
	'calls.participantsRemove': {
		ok: boolean;
		[key: string]: unknown;
	};
	'calls.update': {
		ok: boolean;
		call?: {
			id?: string;
			date_start?: number;
			external_unique_id?: string;
			join_url?: string;
			desktop_app_join_url?: string;
			external_display_id?: string;
			title?: string;
			users?: unknown[];
		};
		[key: string]: unknown;
	};
	'canvases.accessDelete': {
		ok: boolean;
		[key: string]: unknown;
	};
	'canvases.accessSet': {
		ok: boolean;
		[key: string]: unknown;
	};
	'canvases.create': {
		ok: boolean;
		canvas_id?: string;
		[key: string]: unknown;
	};
	'canvases.delete': {
		ok: boolean;
		[key: string]: unknown;
	};
	'canvases.edit': {
		ok: boolean;
		[key: string]: unknown;
	};
	'canvases.getContent': {
		ok: boolean;
		content?: string;
		[key: string]: unknown;
	};
	'canvases.findSections': {
		ok: boolean;
		sections?: Record<string, unknown>[];
		[key: string]: unknown;
	};
	'messages.deleteScheduled': {
		ok: boolean;
		[key: string]: unknown;
	};
	'messages.postMeMessage': {
		ok: boolean;
		channel?: string;
		ts?: string;
		[key: string]: unknown;
	};
	'messages.postEphemeral': {
		ok: boolean;
		message_ts?: string;
		[key: string]: unknown;
	};
	'messages.schedule': {
		ok: boolean;
		channel?: string;
		scheduled_message_id?: string;
		post_at?: string;
		message?: {
			text?: string;
			username?: string;
			bot_id?: string;
			attachments?: unknown[];
			type?: string;
			subtype?: string;
		};
		[key: string]: unknown;
	};
	'messages.listScheduled': {
		ok: boolean;
		scheduled_messages?: Record<string, unknown>[];
		response_metadata?: {
			next_cursor?: string;
		};
		[key: string]: unknown;
	};
	'channels.acceptSharedInvite': {
		ok: boolean;
		implicit_approval?: boolean;
		channel_id?: string;
		invite_id?: string;
		[key: string]: unknown;
	};
	'channels.approveSharedInvite': {
		ok: boolean;
		[key: string]: unknown;
	};
	'channels.createCanvas': {
		ok: boolean;
		canvas_id?: string;
		[key: string]: unknown;
	};
	'channels.declineSharedInvite': {
		ok: boolean;
		[key: string]: unknown;
	};
	'channels.externalInvitePermissionsSet': {
		ok: boolean;
		[key: string]: unknown;
	};
	'channels.inviteShared': {
		ok: boolean;
		invite_id?: string;
		is_legacy_shared_channel?: boolean;
		[key: string]: unknown;
	};
	'channels.listConnectInvites': {
		ok: boolean;
		[key: string]: unknown;
	};
	'channels.markRead': {
		ok: boolean;
		[key: string]: unknown;
	};
	'channels.requestSharedInviteApprove': {
		ok: boolean;
		invite_id?: string;
		[key: string]: unknown;
	};
	'channels.requestSharedInviteDeny': {
		ok: boolean;
		invite_id?: string;
		[key: string]: unknown;
	};
	'channels.requestSharedInviteList': {
		ok: boolean;
		invite_requests?: Record<string, unknown>[];
		response_metadata?: {
			next_cursor?: string;
		};
		[key: string]: unknown;
	};
	'dnd.endDnd': {
		ok: boolean;
		[key: string]: unknown;
	};
	'dnd.endSnooze': {
		ok: boolean;
		[key: string]: unknown;
	};
	'dnd.get': {
		ok: boolean;
		[key: string]: unknown;
	};
	'dnd.setSnooze': {
		ok: boolean;
		snooze_enabled?: boolean;
		snooze_endtime?: number;
		snooze_remaining?: number;
		snooze_is_indefinite?: boolean;
		[key: string]: unknown;
	};
	'dnd.getTeam': {
		ok: boolean;
		users?: {
			U023BECGF?: Record<string, unknown>;
			W058CJVAA?: Record<string, unknown>;
		};
		[key: string]: unknown;
	};
	'emoji.list': {
		ok: boolean;
		[key: string]: unknown;
	};
	'files.commentsDelete': {
		ok: boolean;
		[key: string]: unknown;
	};
	'files.delete': {
		ok: boolean;
		[key: string]: unknown;
	};
	'files.remoteAdd': {
		ok: boolean;
		file?: {
			id?: string;
			created?: number;
			timestamp?: number;
			name?: string;
			title?: string;
			mimetype?: string;
			filetype?: string;
			pretty_type?: string;
			user?: string;
			user_team?: string;
			editable?: boolean;
			size?: number;
			mode?: string;
			is_external?: boolean;
			external_type?: string;
			is_public?: boolean;
			public_url_shared?: boolean;
			display_as_bot?: boolean;
			username?: string;
			url_private?: string;
			media_display_type?: string;
			permalink?: string;
			comments_count?: number;
			is_starred?: boolean;
			shares?: Record<string, unknown>;
			channels?: unknown[];
			groups?: unknown[];
			ims?: unknown[];
			has_more_shares?: boolean;
			external_id?: string;
			external_url?: string;
			has_rich_preview?: boolean;
			file_access?: string;
		};
		[key: string]: unknown;
	};
	'files.remoteGet': {
		ok: boolean;
		file?: {
			id?: string;
			created?: number;
			timestamp?: number;
			name?: string;
			title?: string;
			mimetype?: string;
			filetype?: string;
			pretty_type?: string;
			user?: string;
			user_team?: string;
			editable?: boolean;
			size?: number;
			mode?: string;
			is_external?: boolean;
			external_type?: string;
			is_public?: boolean;
			public_url_shared?: boolean;
			display_as_bot?: boolean;
			username?: string;
			url_private?: string;
			media_display_type?: string;
			permalink?: string;
			comments_count?: number;
			is_starred?: boolean;
			shares?: Record<string, unknown>;
			channels?: unknown[];
			groups?: unknown[];
			ims?: unknown[];
			has_more_shares?: boolean;
			external_id?: string;
			external_url?: string;
			has_rich_preview?: boolean;
			file_access?: string;
		};
		[key: string]: unknown;
	};
	'files.remoteList': {
		ok: boolean;
		files?: unknown[];
		response_metadata?: {
			next_cursor?: string;
		};
		[key: string]: unknown;
	};
	'files.remoteRemove': {
		ok: boolean;
		[key: string]: unknown;
	};
	'files.remoteShare': {
		ok: boolean;
		file?: {
			id?: string;
			created?: number;
			timestamp?: number;
			name?: string;
			title?: string;
			mimetype?: string;
			filetype?: string;
			pretty_type?: string;
			user?: string;
			user_team?: string;
			editable?: boolean;
			size?: number;
			mode?: string;
			is_external?: boolean;
			external_type?: string;
			is_public?: boolean;
			public_url_shared?: boolean;
			display_as_bot?: boolean;
			username?: string;
			url_private?: string;
			media_display_type?: string;
			permalink?: string;
			comments_count?: number;
			is_starred?: boolean;
			shares?: Record<string, unknown>;
			channels?: unknown[];
			groups?: unknown[];
			ims?: unknown[];
			has_more_shares?: boolean;
			external_id?: string;
			external_url?: string;
			has_rich_preview?: boolean;
			file_access?: string;
		};
		[key: string]: unknown;
	};
	'files.remoteUpdate': {
		ok: boolean;
		file?: {
			id?: string;
			created?: number;
			timestamp?: number;
			name?: string;
			title?: string;
			mimetype?: string;
			filetype?: string;
			pretty_type?: string;
			user?: string;
			user_team?: string;
			editable?: boolean;
			size?: number;
			mode?: string;
			is_external?: boolean;
			external_type?: string;
			is_public?: boolean;
			public_url_shared?: boolean;
			display_as_bot?: boolean;
			username?: string;
			url_private?: string;
			media_display_type?: string;
			permalink?: string;
			comments_count?: number;
			is_starred?: boolean;
			shares?: Record<string, unknown>;
			channels?: unknown[];
			groups?: unknown[];
			ims?: unknown[];
			has_more_shares?: boolean;
			external_id?: string;
			external_url?: string;
			has_rich_preview?: boolean;
			file_access?: string;
		};
		[key: string]: unknown;
	};
	'files.revokePublicURL': {
		ok: boolean;
		[key: string]: unknown;
	};
	'files.sharedPublicURL': {
		ok: boolean;
		[key: string]: unknown;
	};
	'pins.add': {
		ok: boolean;
		[key: string]: unknown;
	};
	'pins.list': {
		items?: Record<string, unknown>[];
		ok: boolean;
		[key: string]: unknown;
	};
	'pins.remove': {
		ok: boolean;
		[key: string]: unknown;
	};
	'reactions.list': {
		items?: Record<string, unknown>[];
		ok: boolean;
		response_metadata?: {
			next_cursor?: string;
		};
		[key: string]: unknown;
	};
	'reminders.add': {
		ok: boolean;
		reminder?: {
			id?: string;
			creator?: string;
			user?: string;
			text?: string;
			recurring?: boolean;
			time?: number;
			complete_ts?: number;
		};
		[key: string]: unknown;
	};
	'messages.searchAll': {
		files?: {
			matches?: unknown[];
			pagination?: Record<string, unknown>;
			paging?: Record<string, unknown>;
			total?: number;
		};
		messages?: {
			matches?: unknown[];
			pagination?: Record<string, unknown>;
			paging?: Record<string, unknown>;
			total?: number;
		};
		ok: boolean;
		posts?: {
			matches?: unknown[];
			total?: number;
		};
		query?: string;
		[key: string]: unknown;
	};
	'files.search': {
		files?: {
			matches?: unknown[];
			pagination?: Record<string, unknown>;
			paging?: Record<string, unknown>;
			total?: number;
		};
		ok: boolean;
		query?: string;
		[key: string]: unknown;
	};
	'lists.accessDelete': {
		ok: boolean;
		[key: string]: unknown;
	};
	'lists.accessSet': {
		ok: boolean;
		[key: string]: unknown;
	};
	'lists.create': {
		ok: boolean;
		list_id?: string;
		[key: string]: unknown;
	};
	'lists.downloadGet': {
		ok: boolean;
		status?: string;
		download_url?: string;
		[key: string]: unknown;
	};
	'lists.downloadStart': {
		ok: boolean;
		job_id?: string;
		[key: string]: unknown;
	};
	'lists.itemsCreate': {
		ok: boolean;
		item?: {
			id?: string;
			list_id?: string;
			date_created?: number;
			created_by?: string;
			updated_by?: string;
			fields?: unknown[];
			updated_timestamp?: string;
		};
		[key: string]: unknown;
	};
	'lists.itemsDelete': {
		ok: boolean;
		[key: string]: unknown;
	};
	'lists.itemsDeleteMultiple': {
		ok: boolean;
		[key: string]: unknown;
	};
	'lists.itemsGet': {
		ok: boolean;
		list?: {
			id?: string;
			created?: number;
			timestamp?: number;
			name?: string;
			title?: string;
			mimetype?: string;
			filetype?: string;
			pretty_type?: string;
			user?: string;
			user_team?: string;
			editable?: boolean;
			size?: number;
			mode?: string;
			is_external?: boolean;
			external_type?: string;
			is_public?: boolean;
			public_url_shared?: boolean;
			display_as_bot?: boolean;
			username?: string;
			list_metadata?: Record<string, unknown>;
			list_limits?: Record<string, unknown>;
			url_private?: string;
			url_private_download?: string;
			permalink?: string;
			permalink_public?: string;
			last_editor?: string;
			list_csv_download_url?: string;
			updated?: number;
			is_starred?: boolean;
			skipped_shares?: boolean;
			teams_shared_with?: unknown[];
			is_restricted_sharing_enabled?: boolean;
			has_rich_preview?: boolean;
			file_access?: string;
			access?: string;
			org_or_workspace_access?: string;
			is_ai_suggested?: boolean;
		};
		record?: {
			id?: string;
			list_id?: string;
			date_created?: number;
			created_by?: string;
			updated_by?: string;
			fields?: unknown[];
			updated_timestamp?: string;
		};
		subtasks?: unknown[];
		[key: string]: unknown;
	};
	'lists.itemsList': {
		ok: boolean;
		items?: Record<string, unknown>[];
		response_metadata?: {
			next_cursor?: string;
		};
		[key: string]: unknown;
	};
	'lists.itemsUpdate': {
		ok: boolean;
		[key: string]: unknown;
	};
	'lists.update': {
		ok: boolean;
		[key: string]: unknown;
	};
	'team.accessLogs': {
		ok: boolean;
		logins?: Record<string, unknown>[];
		paging?: {
			count?: number;
			total?: number;
			page?: number;
			pages?: number;
		};
		[key: string]: unknown;
	};
	'team.billableInfo': {
		ok: boolean;
		billable_info?: {
			U0632EWRW?: Record<string, unknown>;
			U02UCPE1R?: Record<string, unknown>;
			U02UEBSD2?: Record<string, unknown>;
		};
		[key: string]: unknown;
	};
	'team.billingInfo': {
		ok: boolean;
		plan?: string;
		[key: string]: unknown;
	};
	'team.externalTeamsDisconnect': {
		ok: boolean;
		[key: string]: unknown;
	};
	'team.externalTeamsList': {
		ok: boolean;
		organizations?: Record<string, unknown>[];
		total_count?: number;
		response_metadata?: {
			next_cursor?: string;
		};
		[key: string]: unknown;
	};
	'team.get': {
		ok: boolean;
		team?: {
			id?: string;
			name?: string;
			domain?: string;
			email_domain?: string;
			icon?: Record<string, unknown>;
			enterprise_id?: string;
			enterprise_name?: string;
		};
		[key: string]: unknown;
	};
	'team.integrationLogs': {
		ok: boolean;
		[key: string]: unknown;
	};
	'team.preferencesList': {
		ok: boolean;
		display_real_names?: boolean;
		disable_file_uploads?: string;
		msg_edit_window_mins?: number;
		who_can_post_general?: string;
		[key: string]: unknown;
	};
	'team.getProfile': {
		ok: boolean;
		profile?: {
			fields?: unknown[];
			sections?: unknown[];
		};
		[key: string]: unknown;
	};
	'userGroups.listUsers': {
		ok: boolean;
		users?: string[];
		[key: string]: unknown;
	};
	'userGroups.setUsers': {
		ok: boolean;
		usergroup?: {
			id?: string;
			team_id?: string;
			is_usergroup?: boolean;
			name?: string;
			description?: string;
			handle?: string;
			is_external?: boolean;
			date_create?: number;
			date_update?: number;
			date_delete?: number;
			auto_type?: unknown;
			created_by?: string;
			updated_by?: string;
			deleted_by?: unknown;
			prefs?: Record<string, unknown>;
			users?: unknown[];
			user_count?: number;
		};
		[key: string]: unknown;
	};
	'users.deletePhoto': {
		ok: boolean;
		[key: string]: unknown;
	};
	'users.discoverableContactsLookup': {
		ok: boolean;
		is_discoverable?: boolean;
		[key: string]: unknown;
	};
	'users.getByEmail': {
		ok: boolean;
		user?: {
			id?: string;
			team_id?: string;
			name?: string;
			deleted?: boolean;
			color?: string;
			real_name?: string;
			tz?: string;
			tz_label?: string;
			tz_offset?: number;
			profile?: Record<string, unknown>;
			is_admin?: boolean;
			is_owner?: boolean;
			is_primary_owner?: boolean;
			is_restricted?: boolean;
			is_ultra_restricted?: boolean;
			is_bot?: boolean;
			updated?: number;
			is_app_user?: boolean;
			has_2fa?: boolean;
		};
		[key: string]: unknown;
	};
	'users.setPresence': {
		ok: boolean;
		[key: string]: unknown;
	};
	'workflows.featuredAdd': {
		ok: boolean;
		[key: string]: unknown;
	};
	'workflows.featuredList': {
		ok: boolean;
		featured_workflows?: Record<string, unknown>[];
		[key: string]: unknown;
	};
	'workflows.featuredRemove': {
		ok: boolean;
		[key: string]: unknown;
	};
	'workflows.featuredSet': {
		ok: boolean;
		[key: string]: unknown;
	};
	'workflows.triggersPermissionsAdd': {
		ok: boolean;
		permission_type?: string;
		user_ids?: string[];
		channel_ids?: string[];
		[key: string]: unknown;
	};
	'workflows.triggersPermissionsList': {
		ok: boolean;
		permission_type?: string;
		user_ids?: string[];
		[key: string]: unknown;
	};
	'workflows.triggersPermissionsRemove': {
		ok: boolean;
		permission_type?: string;
		user_ids?: string[];
		channel_ids?: string[];
		[key: string]: unknown;
	};
	'workflows.triggersPermissionsSet': {
		ok: boolean;
		permission_type?: string;
		user_ids?: string[];
		[key: string]: unknown;
	};
};

export type SlackOperationId = keyof SlackOperationInputs;
