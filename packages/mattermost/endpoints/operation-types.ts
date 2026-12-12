// Generated from Mattermost's OpenAPI spec (https://github.com/mattermost/mattermost/tree/c3461452f080f08429f95ffe4347d9c518747f4b/api/v4/source,
// fetched 2026-12-12); mattermost-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type MattermostJsonValue =
	| null
	| boolean
	| number
	| string
	| MattermostJsonValue[]
	| { [key: string]: MattermostJsonValue | undefined };

export const MATTERMOST_OPERATION_IDS = [
	'bookmarks.createChannelBookmark',
	'bookmarks.deleteChannelBookmark',
	'bookmarks.listChannelBookmarksForChannel',
	'bookmarks.updateChannelBookmark',
	'bookmarks.updateChannelBookmarkSortOrder',
	'bots.assignBot',
	'bots.convertBotToUser',
	'bots.create',
	'bots.disableBot',
	'bots.enableBot',
	'bots.get',
	'bots.list',
	'bots.patch',
	'channels.addMember',
	'channels.autocompleteChannelsForTeam',
	'channels.autocompleteChannelsForTeamForSearch',
	'channels.channelMembersMinusGroupMembers',
	'channels.convertGroupMessageToChannel',
	'channels.create',
	'channels.createDirectChannel',
	'channels.createGroupChannel',
	'channels.createSidebarCategoryForTeamForUser',
	'channels.delete',
	'channels.get',
	'channels.getByName',
	'channels.getByNameForTeamName',
	'channels.getForUser',
	'channels.getGroupMessageMembersCommonTeams',
	'channels.getManagedCategories',
	'channels.getMember',
	'channels.getMemberCount',
	'channels.getMemberCountsByGroup',
	'channels.getMembersByIds',
	'channels.getMembersForUser',
	'channels.getMembersTimezones',
	'channels.getModerations',
	'channels.getPinnedPosts',
	'channels.getRecommendedChannelsForTeam',
	'channels.getSidebarCategoriesForTeamForUser',
	'channels.getSidebarCategoryForTeamForUser',
	'channels.getSidebarCategoryOrderForTeamForUser',
	'channels.getStats',
	'channels.getUnread',
	'channels.list',
	'channels.listDeletedChannelsForTeam',
	'channels.listForUser',
	'channels.listMembers',
	'channels.listPrivateChannelsForTeam',
	'channels.listPublic',
	'channels.listPublicChannelsByIdsForTeam',
	'channels.markAllDirectMessagesRead',
	'channels.markAllTeamChannelsRead',
	'channels.markChannelsReadForUser',
	'channels.moveChannel',
	'channels.patch',
	'channels.patchModerations',
	'channels.removeSidebarCategoryForTeamForUser',
	'channels.removeUserFromChannel',
	'channels.restoreChannel',
	'channels.searchAllChannels',
	'channels.searchChannels',
	'channels.searchGroupChannels',
	'channels.setChannelMembers',
	'channels.update',
	'channels.updateMemberAutotranslation',
	'channels.updateMemberSchemeRoles',
	'channels.updateNotifyProps',
	'channels.updatePrivacy',
	'channels.updateRoles',
	'channels.updateScheme',
	'channels.updateSidebarCategoriesForTeamForUser',
	'channels.updateSidebarCategoryForTeamForUser',
	'channels.updateSidebarCategoryOrderForTeamForUser',
	'channels.viewChannel',
	'contentFlagging.generateCFPostExposureReport',
	'contentFlagging.generateCFPostReport',
	'contentFlagging.getCFConfig',
	'contentFlagging.getCFFields',
	'contentFlagging.getCFFlagConfig',
	'contentFlagging.getCFPost',
	'contentFlagging.getCFPostFieldValues',
	'contentFlagging.getCFTeamStatus',
	'contentFlagging.keepCFPost',
	'contentFlagging.postCFPostFlag',
	'contentFlagging.postCFPostReviewer',
	'contentFlagging.removeCFPost',
	'contentFlagging.searchCFTeamReviewers',
	'contentFlagging.updateCFConfig',
	'emoji.autocompleteEmoji',
	'emoji.create',
	'emoji.delete',
	'emoji.downloadImage',
	'emoji.get',
	'emoji.getByName',
	'emoji.getEmojisByNames',
	'emoji.list',
	'emoji.searchEmoji',
	'files.download',
	'files.downloadPreview',
	'files.downloadThumbnail',
	'files.getMetadata',
	'files.search',
	'files.searchForTeam',
	'files.upload',
	'groups.addGroupMembers',
	'groups.create',
	'groups.delete',
	'groups.deleteMembers',
	'groups.get',
	'groups.getByNames',
	'groups.getByUserId',
	'groups.getStats',
	'groups.getSyncableForChannelId',
	'groups.getSyncableForTeamId',
	'groups.getSyncablesChannels',
	'groups.getSyncablesTeams',
	'groups.linkGroupSyncableForChannel',
	'groups.linkGroupSyncableForTeam',
	'groups.list',
	'groups.listAssociatedToChannelsByTeam',
	'groups.listByChannel',
	'groups.listByTeam',
	'groups.listUsers',
	'groups.patch',
	'groups.patchSyncableForChannel',
	'groups.patchSyncableForTeam',
	'groups.restoreGroup',
	'groups.unlinkGroupSyncableForChannel',
	'groups.unlinkGroupSyncableForTeam',
	'groups.unlinkLdapGroup',
	'outgoingWebhooks.delete',
	'outgoingWebhooks.get',
	'outgoingWebhooks.list',
	'outgoingWebhooks.update',
	'posts.burnPost',
	'posts.create',
	'posts.createEphemeral',
	'posts.delete',
	'posts.deleteAcknowledgementForPost',
	'posts.doPostAction',
	'posts.get',
	'posts.getAroundLastUnread',
	'posts.getEditHistoryForPost',
	'posts.getFileInfosForPost',
	'posts.getInfo',
	'posts.getPostsByIds',
	'posts.getThread',
	'posts.listFlaggedPostsForUser',
	'posts.listInChannel',
	'posts.patch',
	'posts.pinPost',
	'posts.restorePostVersion',
	'posts.revealPost',
	'posts.rewriteMessage',
	'posts.saveAcknowledgementForPost',
	'posts.search',
	'posts.searchPostsInAllTeams',
	'posts.setPostReminder',
	'posts.setPostUnread',
	'posts.unpinPost',
	'posts.update',
	'preferences.delete',
	'preferences.get',
	'preferences.getByCategoryByName',
	'preferences.listByCategory',
	'preferences.update',
	'properties.createPropertyField',
	'properties.createPropertyFieldOptions',
	'properties.deletePropertyField',
	'properties.deletePropertyFieldOptions',
	'properties.getChannelAttributeComplianceSummary',
	'properties.getChannelAttributeComplianceSummaryForNewField',
	'properties.getPropertyFieldOptions',
	'properties.getPropertyFieldOptionsInUse',
	'properties.getPropertyFieldValueCount',
	'properties.getPropertyFields',
	'properties.getPropertyValues',
	'properties.getSystemPropertyValues',
	'properties.listChannelsMissingAttributeValue',
	'properties.notifyChannelAdminsOfMissingAttributeValue',
	'properties.searchGlobalAttributes',
	'properties.searchPropertyFields',
	'properties.updatePropertyField',
	'properties.updatePropertyFieldOptions',
	'properties.updatePropertyValues',
	'properties.updateSystemPropertyValues',
	'reactions.delete',
	'reactions.list',
	'reactions.saveReaction',
	'recaps.create',
	'recaps.delete',
	'recaps.get',
	'recaps.getLimitStatus',
	'recaps.listForUser',
	'recaps.markRecapAsRead',
	'recaps.markRecapsAsViewed',
	'recaps.regenerateRecap',
	'reports.getPostsForReporting',
	'reports.getUserCountForReporting',
	'reports.listUsersForReporting',
	'reports.startBatchUsersExport',
	'roles.get',
	'roles.getByName',
	'roles.list',
	'roles.listByNames',
	'roles.patch',
	'scheduledPost.create',
	'scheduledPost.delete',
	'scheduledPost.getUserScheduledPosts',
	'scheduledPost.update',
	'scheduledRecaps.create',
	'scheduledRecaps.delete',
	'scheduledRecaps.get',
	'scheduledRecaps.list',
	'scheduledRecaps.pauseScheduledRecap',
	'scheduledRecaps.resumeScheduledRecap',
	'scheduledRecaps.update',
	'status.getUserStatus',
	'status.getUsersStatusesByIds',
	'status.postUserRecentCustomStatusDelete',
	'status.removeRecentCustomStatus',
	'status.unsetUserCustomStatus',
	'status.updateUserCustomStatus',
	'status.updateUserStatus',
	'system.getAnalyticsOld',
	'system.getPing',
	'system.listSupportedTimezone',
	'teams.addMember',
	'teams.addTeamMemberFromInvite',
	'teams.addTeamMembers',
	'teams.create',
	'teams.deleteMember',
	'teams.downloadIcon',
	'teams.get',
	'teams.getAccessControlAttributes',
	'teams.getAccessControlPolicy',
	'teams.getByName',
	'teams.getInviteInfo',
	'teams.getMember',
	'teams.getMembersByIds',
	'teams.getMembersForUser',
	'teams.getStats',
	'teams.getUnread',
	'teams.getUnreadForUser',
	'teams.invalidateEmailInvites',
	'teams.inviteGuestsToTeam',
	'teams.inviteUsersToTeam',
	'teams.list',
	'teams.listForUser',
	'teams.listMembers',
	'teams.patch',
	'teams.regenerateTeamInviteId',
	'teams.removeTeamIcon',
	'teams.restoreTeam',
	'teams.searchTeams',
	'teams.setTeamIcon',
	'teams.softDeleteTeam',
	'teams.teamExists',
	'teams.teamMembersMinusGroupMembers',
	'teams.update',
	'teams.updateMemberRoles',
	'teams.updateMemberSchemeRoles',
	'teams.updatePrivacy',
	'teams.updateScheme',
	'termsOfService.create',
	'termsOfService.get',
	'threads.getUserThread',
	'threads.listUserThreads',
	'threads.setThreadUnreadByPostId',
	'threads.startFollowingThread',
	'threads.stopFollowingThread',
	'threads.updateReadForUser',
	'threads.updateThreadReadForUser',
	'uploads.create',
	'uploads.get',
	'uploads.uploadBytes',
	'users.autocompleteUsers',
	'users.create',
	'users.delete',
	'users.deleteDraft',
	'users.deleteDraftForThread',
	'users.demoteUserToGuest',
	'users.downloadDefaultImage',
	'users.downloadProfileImage',
	'users.get',
	'users.getAudits',
	'users.getByAuthData',
	'users.getByEmail',
	'users.getByGroupChannelIds',
	'users.getByUsername',
	'users.getByUsernames',
	'users.getDrafts',
	'users.getKnownUsers',
	'users.getServerLimits',
	'users.getTermsOfService',
	'users.getTotalUsersStats',
	'users.getTotalUsersStatsFiltered',
	'users.getUploadsForUser',
	'users.list',
	'users.listByIds',
	'users.listChannelMembersWithTeamDataForUser',
	'users.listWithInvalidEmails',
	'users.notifyAdmin',
	'users.patch',
	'users.permanentDeleteAllUsers',
	'users.promoteGuestToUser',
	'users.publishUserTyping',
	'users.registerTermsOfServiceAction',
	'users.search',
	'users.setDefaultProfileImage',
	'users.setProfileImage',
	'users.triggerNotifyAdminPosts',
	'users.update',
	'users.updateActive',
	'users.updateAuth',
	'users.updateRoles',
	'users.upsertDraft',
] as const;

export type MattermostOperationId = (typeof MATTERMOST_OPERATION_IDS)[number];

export type MattermostChannelBannerInput = {
	/** enabled indicates whether the channel banner is enabled or not */
	enabled?: boolean;
	/** text is the actual text that renders in the channel banner. Markdown is supported. */
	text?: string;
	/** background_color is the HEX color code for the banner's background */
	background_color?: string;
};

export type MattermostChannelModeratedRolesPatchInput = {
	guests?: boolean;
	members?: boolean;
};

/** Priority metadata associated with a post or draft. */
export type MattermostPostPriorityInput = {
	/** The priority label of a post, either empty, important, or urgent. */
	priority?: '' | 'important' | 'urgent';
	/** Whether the post author has requested acknowledgements. */
	requested_ack?: boolean;
	/** Whether persistent notifications are enabled for the post. */
	persistent_notifications?: boolean;
};

export type MattermostPreferenceInput = {
	/** The ID of the user that owns this preference */
	user_id?: string;
	category?: string;
	name?: string;
	value?: string;
};

/** One option of a property field, as the property field options endpoints read and write it. */
export type MattermostPropertyFieldOptionInput = {
	/** The option ID. Assigned by the server when the option is created; don't send it when creating an option. Required when updating one. */
	id?: string;
	/** The option name. Required on every write. Names are unique among the options a field has, including options it inherits from a template. */
	name?: string;
	/** The option color. Left as it was when omitted on an update. */
	color?: string;
	/** Additional attributes of the option. Can't contain the keys `id`, `name`, `color` or `rank`. Left as they were when omitted on an update. */
	attrs?: Record<string, MattermostJsonValue>;
	/** `graph` fields only: the names of up to 100 options directly above this one; none makes it top-level. Omitting it on an update keeps the current parents. A cycle or a hierarchy deeper than 100 levels returns 400. */
	parents?: Array<string>;
	/** `true` when the option is inherited from the linked template, where it must be changed. Ignored on writes. */
	read_only?: boolean;
	/** When the option was created. Ignored on writes. */
	create_at?: number;
};

/** User's sidebar category */
export type MattermostSidebarCategoryInput = {
	id?: string;
	user_id?: string;
	team_id?: string;
	display_name?: string;
	type?: 'channels' | 'custom' | 'direct_messages' | 'favorites';
};

export type MattermostTeamMemberInput = {
	/** The ID of the team this member belongs to. */
	team_id?: string;
	/** The ID of the user this member relates to. */
	user_id?: string;
	/** The complete list of roles assigned to this team member, as a space-separated list of role names, including any roles granted implicitly through permissions schemes. */
	roles?: string;
	/** The time in milliseconds that this team member was deleted. */
	delete_at?: number;
	/** Whether this team member holds the default user role defined by the team's permissions scheme. */
	scheme_user?: boolean;
	/** Whether this team member holds the default admin role defined by the team's permissions scheme. */
	scheme_admin?: boolean;
	/** The list of roles explicitly assigned to this team member, as a space separated list of role names. This list does *not* include any roles granted implicitly through permissions schemes. */
	explicit_roles?: string;
};

export type MattermostTimezoneInput = {
	/** Set to "true" to use the browser/system timezone, "false" to set manually. Defaults to "true". */
	useAutomaticTimezone?: string;
	/** Value when setting manually the timezone, i.e. "Europe/Berlin". */
	manualTimezone?: string;
	/** This value is set automatically when the "useAutomaticTimezone" is set to "true". */
	automaticTimezone?: string;
};

export type MattermostUserNotifyPropsInput = {
	/** Set to "true" to enable email notifications, "false" to disable. Defaults to "true". */
	email?: string;
	/** Set to "all" to receive push notifications for all activity, "mention" for mentions and direct messages only, and "none" to disable. Defaults to "mention". */
	push?: string;
	/** Set to "all" to receive desktop notifications for all activity, "mention" for mentions and direct messages only, and "none" to disable. Defaults to "all". */
	desktop?: string;
	/** Set to "true" to enable sound on desktop notifications, "false" to disable. Defaults to "true". */
	desktop_sound?: string;
	/** A comma-separated list of words to count as mentions. Defaults to username and @username. */
	mention_keys?: string;
	/** Set to "true" to enable channel-wide notifications (@channel, @all, etc.), "false" to disable. Defaults to "true". */
	channel?: string;
	/** Set to "true" to enable mentions for first name. Defaults to "true" if a first name is set, "false" otherwise. */
	first_name?: string;
	/** The message sent to users when they are auto-responded to. Defaults to "". */
	auto_responder_message?: string;
	/** Set to "all" to enable mobile push notifications for followed threads and "none" to disable. Defaults to "all". */
	push_threads?: string;
	/** Set to "any" to enable notifications for comments to any post you have replied to, "root" for comments on your posts, and "never" to disable. Only affects users with collapsed reply threads disabled. Defaults to "never". */
	comments?: string;
	/** Set to "all" to enable desktop notifications for followed threads and "none" to disable. Defaults to "all". */
	desktop_threads?: string;
	/** Set to "all" to enable email notifications for followed threads and "none" to disable. Defaults to "all". */
	email_threads?: string;
};

export type MattermostAccessControlPolicy = {
	/** The unique identifier of the policy. For a `channel` policy it's the channel ID, and for a `team` policy it's the team ID. */
	id?: string | null;
	/** The name of the policy. Required for `parent` and `permission` policies. */
	name?: string | null;
	/** The type of policy. `parent` is a system-wide policy that channel and team policies can import; `channel` and `team` apply to the channel or team with the same ID; `permission` restricts actions for a system role. The REST API rejects plugin-owned types (`<pluginId>:<type>`). */
	type?: string | null;
	/** Deprecated and ignored when a policy is saved. From v12.0, auto-adding is set per membership rule in `rules[].metadata.auto_add`, which the activate endpoints set. */
	active?: boolean | null;
	/** The time in milliseconds this revision of the policy was saved. */
	create_at?: number | null;
	/** The revision number of the policy. Set by the server: 1 when the policy is created, then one higher each time it's saved. */
	revision?: number | null;
	/** The policy format version, which sets how the policy is validated. The server sets it on save: `v0.3`, or `v0.4` for a `channel` policy with permission rules. Older policies can have `v0.1` or `v0.2`; `v0.5` is for plugin-owned policies. */
	version?: string | null;
	/** The system role a `permission` policy applies to, such as `system_guest`, `system_user` or `system_admin`. A `permission` policy must have exactly one role. */
	roles?: Array<string> | null;
	/** The IDs of the `parent` policies this policy imports; users must also satisfy their rules. `parent` and `permission` policies can't import. */
	imports?: Array<string> | null;
	/** The rules of the policy. Rules for the same role and action are combined with OR. */
	rules?: Array<MattermostAccessControlPolicyRule> | null;
	/** Empty for a system-wide policy, or `team` for a policy owned by one team, such as a `parent` policy created for that team. */
	scope?: string | null;
	/** The ID of the team when `scope` is `team`. */
	scope_id?: string | null;
	/** Computed by the server and not saved. For a `parent` policy, getting it or searching with `include_children` adds `child_ids` (the policies that import it), `channel_count` and `team_count`. */
	props?: Record<string, MattermostJsonValue> | null;
};

export type MattermostAccessControlPolicyRule = {
	/** A label for the rule. Required for permission rules in a `channel` policy, where it must be unique within the policy. A membership rule has no name. */
	name?: string | null;
	/** The channel role a permission rule in a `channel` policy applies to. Required for those rules, and must be empty on a membership rule. */
	role?: string | null;
	/** The actions the rule governs: `membership` (who can be a member; alone in its rule in a `channel` policy), or `upload_file_attachment`, `download_file_attachment`, and `create_burn_on_read_post` (who can send burn-on-read posts; requires server version 12.1 or later). */
	actions?: Array<string> | null;
	/** The rule in CEL, for example `user.attributes.Department == "Engineering"`. Users for whom it's true are allowed the rule's actions. Only a membership rule can leave it empty. */
	expression?: string | null;
	/** Settings for the rule that aren't part of the expression. Only `auto_add` is accepted. */
	metadata?: {
		/** Membership rule only. `always` adds matching users to the channel or team at each sync; empty turns it off. Not inherited from imported parents. */
		auto_add?: string | null;
	} | null;
};

export type MattermostAudit = {
	id?: string | null;
	/** The time in milliseconds a audit was created */
	create_at?: number | null;
	user_id?: string | null;
	action?: string | null;
	extra_info?: string | null;
	ip_address?: string | null;
	session_id?: string | null;
};

/** A bot account */
export type MattermostBot = {
	/** The user id of the associated user entry. */
	user_id?: string | null;
	/** The time in milliseconds a bot was created */
	create_at?: number | null;
	/** The time in milliseconds a bot was last updated */
	update_at?: number | null;
	/** The time in milliseconds a bot was deleted */
	delete_at?: number | null;
	username?: string | null;
	display_name?: string | null;
	description?: string | null;
	/** The user id of the user that currently owns this bot. */
	owner_id?: string | null;
};

export type MattermostChannel = {
	id?: string | null;
	/** The time in milliseconds a channel was created */
	create_at?: number | null;
	/** The time in milliseconds a channel was last updated */
	update_at?: number | null;
	/** The time in milliseconds a channel was deleted */
	delete_at?: number | null;
	team_id?: string | null;
	type?: string | null;
	display_name?: string | null;
	name?: string | null;
	header?: string | null;
	purpose?: string | null;
	/** The time in milliseconds of the last post of a channel */
	last_post_at?: number | null;
	total_msg_count?: number | null;
	/** Deprecated in Mattermost 5.0 release */
	extra_update_at?: number | null;
	creator_id?: string | null;
};

export type MattermostChannelAttributeAdmin = {
	id?: string | null;
	username?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	nickname?: string | null;
};

export type MattermostChannelAttributeComplianceSummary = {
	field_id?: string | null;
	required?: boolean | null;
	missing_channel_count?: number | null;
	shared_channel_count?: number | null;
	unique_admin_count?: number | null;
	channels_without_admin_count?: number | null;
	/** The message channel admins would receive, as Markdown, without the list of their own channels that follows it in the direct message. */
	message_preview?: string | null;
	/** Milliseconds until notifying the channel admins about this attribute is accepted again. 0 when it is accepted now, and always 0 in create mode. */
	notify_cooldown_ms?: number | null;
};

/** Returned when the notification is accepted. Direct messages are delivered in the background after the response, so the counts describe who was queued to receive a message, not who has received one. */
export type MattermostChannelAttributeNotifyResult = {
	/** The number of channel admins queued to receive a direct message. */
	queued_admin_count?: number | null;
	/** The number of channels with an admin that are covered by the queued messages. */
	queued_channel_count?: number | null;
	channels_without_admin_count?: number | null;
	/** True when the number of channel admins to notify hit the server's limit, so some were not queued. */
	truncated?: boolean | null;
};

export type MattermostChannelBookmark = {
	id?: string | null;
	/** The time in milliseconds a channel bookmark was created */
	create_at?: number | null;
	/** The time in milliseconds a channel bookmark was last updated */
	update_at?: number | null;
	/** The time in milliseconds a channel bookmark was deleted */
	delete_at?: number | null;
	channel_id?: string | null;
	/** The ID of the user that the channel bookmark belongs to */
	owner_id?: string | null;
	/** The ID of the file associated with the channel bookmark */
	file_id?: string | null;
	display_name?: string | null;
	/** The order of the channel bookmark */
	sort_order?: number | null;
	/** The URL associated with the channel bookmark */
	link_url?: string | null;
	/** The URL of the image associated with the channel bookmark */
	image_url?: string | null;
	emoji?: string | null;
	type?: string | null;
	/** The ID of the original channel bookmark */
	original_id?: string | null;
	/** The ID of the parent channel bookmark */
	parent_id?: string | null;
};

export type MattermostChannelBookmarkWithFileInfo =
	MattermostChannelBookmark & {
		file?: MattermostFileInfo | null;
	};

export type MattermostChannelListWithTeamData =
	Array<MattermostChannelWithTeamData>;

export type MattermostChannelMember = {
	channel_id?: string | null;
	user_id?: string | null;
	roles?: string | null;
	/** The time in milliseconds the channel was last viewed by the user. This field is omitted when the membership belongs to a user other than the requester, as the value is private to that user. */
	last_viewed_at?: number | null;
	msg_count?: number | null;
	mention_count?: number | null;
	notify_props?: MattermostChannelNotifyProps | null;
	/** The time in milliseconds the channel member was last updated. This field is omitted when the membership belongs to a user other than the requester, as the value is private to that user. */
	last_update_at?: number | null;
};

export type MattermostChannelMemberWithTeamData = MattermostChannelMember & {
	/** The display name of the team to which this channel belongs. */
	team_display_name?: string | null;
	/** The name of the team to which this channel belongs. */
	team_name?: string | null;
	/** The time at which the team to which this channel belongs was last updated. */
	team_update_at?: number | null;
};

export type MattermostChannelMissingAttributeValue = {
	channel_id?: string | null;
	channel_name?: string | null;
	channel_display_name?: string | null;
	channel_type?: string | null;
	team_id?: string | null;
	team_display_name?: string | null;
	/** False for shared channels, which do not block making the attribute required. */
	is_local?: boolean | null;
	/** Empty when the channel has no channel admin. */
	channel_admins?: Array<MattermostChannelAttributeAdmin> | null;
};

export type MattermostChannelModeratedRole = {
	value?: boolean | null;
	enabled?: boolean | null;
};

export type MattermostChannelModeratedRoles = {
	guests?: MattermostChannelModeratedRole | null;
	members?: MattermostChannelModeratedRole | null;
};

export type MattermostChannelModeration = {
	name?: string | null;
	roles?: MattermostChannelModeratedRoles | null;
};

export type MattermostChannelNotifyProps = {
	/** Set to "true" to enable email notifications, "false" to disable, or "default" to use the global user notification setting. */
	email?: string | null;
	/** Set to "all" to receive push notifications for all activity, "mention" for mentions and direct messages only, "none" to disable, or "default" to use the global user notification setting. */
	push?: string | null;
	/** Set to "all" to receive desktop notifications for all activity, "mention" for mentions and direct messages only, "none" to disable, or "default" to use the global user notification setting. */
	desktop?: string | null;
	/** Set to "all" to mark the channel unread for any new message, "mention" to mark unread for new mentions only. Defaults to "all". */
	mark_unread?: string | null;
};

export type MattermostChannelStats = {
	channel_id?: string | null;
	member_count?: number | null;
};

export type MattermostChannelUnread = {
	team_id?: string | null;
	channel_id?: string | null;
	msg_count?: number | null;
	mention_count?: number | null;
};

export type MattermostChannelUnreadAt = {
	/** The ID of the team the channel belongs to. */
	team_id?: string | null;
	/** The ID of the channel the user has access to.. */
	channel_id?: string | null;
	/** No. of messages the user has already read. */
	msg_count?: number | null;
	/** No. of mentions the user has within the unread posts of the channel. */
	mention_count?: number | null;
	/** time in milliseconds when the user last viewed the channel. */
	last_viewed_at?: number | null;
};

export type MattermostChannelWithTeamData = MattermostChannel & {
	/** The display name of the team to which this channel belongs. */
	team_display_name?: string | null;
	/** The name of the team to which this channel belongs. */
	team_name?: string | null;
	/** The time at which the team to which this channel belongs was last updated. */
	team_update_at?: number | null;
	/** The data retention policy to which this team has been assigned. If no such policy exists, or the caller does not have the `sysconsole_read_compliance_data_retention` permission, this field will be null. */
	policy_id?: string | null;
};

export type MattermostChannelsMissingAttributeValueList = {
	channels?: Array<MattermostChannelMissingAttributeValue> | null;
	total_count?: number | null;
};

export type MattermostContentFlaggingConfig = {
	/** Flag to enable or disable content flagging feature */
	EnableContentFlagging?: boolean | null;
};

/** Cooldown state for recap creation */
export type MattermostCooldownStatus = {
	/** Whether the cooldown is currently active */
	is_active?: boolean | null;
	/** Unix timestamp in milliseconds when cooldown ends */
	available_at?: number | null;
	/** Seconds until recap creation is available again */
	retry_after_seconds?: number | null;
};

/** Daily recap usage tracking */
export type MattermostDailyUsageStatus = {
	/** Number of recaps used today */
	used?: number | null;
	/** Maximum recaps allowed per day */
	limit?: number | null;
	/** Unix timestamp in milliseconds when daily usage resets */
	reset_at?: number | null;
};

export type MattermostDraft = {
	create_at?: number | null;
	update_at?: number | null;
	/** Deprecated. Drafts are hard-deleted. */
	delete_at?: number | null;
	user_id?: string | null;
	channel_id?: string | null;
	root_id?: string | null;
	message?: string | null;
	type?: string | null;
	props?: Record<string, MattermostJsonValue> | null;
	file_ids?: Array<string> | null;
	metadata?: MattermostPostMetadata | null;
	priority?: MattermostPostPriority | null;
};

/** Resolved recap limit values for a user. A value of -1 means the limit is disabled/unlimited. */
export type MattermostEffectiveRecapLimits = {
	/** Maximum number of recaps the user can create per day (-1 = unlimited) */
	max_recaps_per_day?: number | null;
	/** Maximum number of scheduled recaps (-1 = unlimited) */
	max_scheduled_recaps?: number | null;
	/** Maximum number of channels per recap (-1 = unlimited) */
	max_channels_per_recap?: number | null;
	/** Maximum number of posts per recap (-1 = unlimited) */
	max_posts_per_recap?: number | null;
	/** Maximum number of tokens per recap (-1 = unlimited) */
	max_tokens_per_recap?: number | null;
	/** Maximum number of posts that can be processed per day (-1 = unlimited) */
	max_posts_per_day?: number | null;
	/** Cooldown period in minutes between recap creations (-1 = no cooldown) */
	cooldown_minutes?: number | null;
	/** Where the effective limits originated from */
	source?: string | null;
	/** Group ID or User ID if overridden, empty for system defaults */
	source_id?: string | null;
};

export type MattermostEmoji = {
	/** The ID of the emoji */
	id?: string | null;
	/** The ID of the user that made the emoji */
	creator_id?: string | null;
	/** The name of the emoji */
	name?: string | null;
	/** The time in milliseconds the emoji was made */
	create_at?: number | null;
	/** The time in milliseconds the emoji was last updated */
	update_at?: number | null;
	/** The time in milliseconds the emoji was deleted */
	delete_at?: number | null;
};

export type MattermostFileInfo = {
	/** The unique identifier for this file */
	id?: string | null;
	/** The ID of the user that uploaded this file */
	user_id?: string | null;
	/** If this file is attached to a post, the ID of that post */
	post_id?: string | null;
	/** The time in milliseconds a file was created */
	create_at?: number | null;
	/** The time in milliseconds a file was last updated */
	update_at?: number | null;
	/** The time in milliseconds a file was deleted */
	delete_at?: number | null;
	/** The name of the file */
	name?: string | null;
	/** The extension at the end of the file name */
	extension?: string | null;
	/** The size of the file in bytes */
	size?: number | null;
	/** The MIME type of the file */
	mime_type?: string | null;
	/** If this file is an image, the width of the file */
	width?: number | null;
	/** If this file is an image, the height of the file */
	height?: number | null;
	/** If this file is an image, whether or not it has a preview-sized version */
	has_preview_image?: boolean | null;
};

export type MattermostFileInfoList = {
	order?: Array<string> | null;
	file_infos?: Record<string, MattermostFileInfo> | null;
	/** The ID of next file info. Not omitted when empty or not relevant. */
	next_file_id?: string | null;
	/** The ID of previous file info. Not omitted when empty or not relevant. */
	prev_file_id?: string | null;
};

export type MattermostGroup = {
	id?: string | null;
	name?: string | null;
	display_name?: string | null;
	description?: string | null;
	source?: string | null;
	remote_id?: string | null;
	create_at?: number | null;
	update_at?: number | null;
	delete_at?: number | null;
	has_syncables?: boolean | null;
};

export type MattermostGroupMember = {
	group_id?: string | null;
	user_id?: string | null;
	create_at?: number | null;
	delete_at?: number | null;
};

export type MattermostGroupSyncableChannel = {
	channel_id?: string | null;
	group_id?: string | null;
	auto_add?: boolean | null;
	create_at?: number | null;
	delete_at?: number | null;
	update_at?: number | null;
};

export type MattermostGroupSyncableChannels = {
	channel_id?: string | null;
	channel_display_name?: string | null;
	channel_type?: string | null;
	team_id?: string | null;
	team_display_name?: string | null;
	team_type?: string | null;
	group_id?: string | null;
	auto_add?: boolean | null;
	create_at?: number | null;
	delete_at?: number | null;
	update_at?: number | null;
};

export type MattermostGroupSyncableTeam = {
	team_id?: string | null;
	group_id?: string | null;
	auto_add?: boolean | null;
	create_at?: number | null;
	delete_at?: number | null;
	update_at?: number | null;
};

export type MattermostGroupSyncableTeams = {
	team_id?: string | null;
	team_display_name?: string | null;
	team_type?: string | null;
	group_id?: string | null;
	auto_add?: boolean | null;
	create_at?: number | null;
	delete_at?: number | null;
	update_at?: number | null;
};

/** group augmented with scheme admin information */
export type MattermostGroupWithSchemeAdmin = {
	group?: MattermostGroup | null;
	scheme_admin?: boolean | null;
};

/** a map of channel id(s) to the set of groups that constrain the corresponding channel in a team */
export type MattermostGroupsAssociatedToChannels = Record<
	string,
	Array<MattermostGroupWithSchemeAdmin>
>;

export type MattermostKnownUsers = Array<MattermostJsonValue>;

/** List of user's categories with their channels */
export type MattermostOrderedSidebarCategories = {
	order?: Array<string> | null;
	categories?: Array<MattermostSidebarCategoryWithChannels> | null;
};

export type MattermostOutgoingWebhook = {
	/** The unique identifier for this outgoing webhook */
	id?: string | null;
	/** The time in milliseconds a outgoing webhook was created */
	create_at?: number | null;
	/** The time in milliseconds a outgoing webhook was last updated */
	update_at?: number | null;
	/** The time in milliseconds a outgoing webhook was deleted */
	delete_at?: number | null;
	/** The Id of the user who created the webhook */
	creator_id?: string | null;
	/** The ID of the team that the webhook watchs */
	team_id?: string | null;
	/** The ID of a public channel that the webhook watchs */
	channel_id?: string | null;
	/** The description for this outgoing webhook */
	description?: string | null;
	/** The display name for this outgoing webhook */
	display_name?: string | null;
	/** List of words for the webhook to trigger on */
	trigger_words?: Array<string> | null;
	/** When to trigger the webhook, `0` when a trigger word is present at all and `1` if the message starts with a trigger word */
	trigger_when?: number | null;
	/** The URLs to POST the payloads to when the webhook is triggered */
	callback_urls?: Array<string> | null;
	/** The format to POST the data in, either `application/json` or `application/x-www-form-urlencoded` */
	content_type?: string | null;
};

export type MattermostPost = {
	id?: string | null;
	/** The time in milliseconds a post was created */
	create_at?: number | null;
	/** The time in milliseconds a post was last updated */
	update_at?: number | null;
	/** The time in milliseconds a post was deleted */
	delete_at?: number | null;
	edit_at?: number | null;
	user_id?: string | null;
	channel_id?: string | null;
	root_id?: string | null;
	original_id?: string | null;
	message?: string | null;
	type?: string | null;
	props?: Record<string, MattermostJsonValue> | null;
	hashtag?: string | null;
	file_ids?: Array<string> | null;
	pending_post_id?: string | null;
	metadata?: MattermostPostMetadata | null;
};

export type MattermostPostAcknowledgement = {
	/** The ID of the user that made this acknowledgement. */
	user_id?: string | null;
	/** The ID of the post to which this acknowledgement was made. */
	post_id?: string | null;
	/** The time in milliseconds in which this acknowledgement was made. */
	acknowledged_at?: number | null;
};

/** Additional team and channel context metadata for a post. */
export type MattermostPostInfo = {
	/** The ID of the channel containing the post. */
	channel_id?: string | null;
	/** The type of the channel containing the post. */
	channel_type?: string | null;
	/** The display name of the channel containing the post. */
	channel_display_name?: string | null;
	/** Whether the requesting user is already a member of the channel. */
	has_joined_channel?: boolean | null;
	/** The ID of the team containing the channel, if applicable. */
	team_id?: string | null;
	/** The type of the team containing the channel, if applicable. */
	team_type?: string | null;
	/** The display name of the team containing the channel, if applicable. */
	team_display_name?: string | null;
	/** Whether the requesting user is already a member of the team. */
	has_joined_team?: boolean | null;
};

export type MattermostPostList = {
	order?: Array<string> | null;
	posts?: Record<string, MattermostPost> | null;
	/** The ID of next post. Not omitted when empty or not relevant. */
	next_post_id?: string | null;
	/** The ID of previous post. Not omitted when empty or not relevant. */
	prev_post_id?: string | null;
	/** Whether there are more items after this page. */
	has_next?: boolean | null;
};

export type MattermostPostListWithSearchMatches = {
	order?: Array<string> | null;
	posts?: Record<string, MattermostPost> | null;
	/** A mapping of post IDs to a list of matched terms within the post. This field will only be populated on servers running version 5.1 or greater with Elasticsearch enabled. */
	matches?: Record<string, Array<string>> | null;
};

/** Additional information used to display a post. */
export type MattermostPostMetadata = {
	/** Information about content embedded in the post including OpenGraph previews, image link previews, and message attachments. This field will be null if the post does not contain embedded content. */
	embeds?: Array<{
		/** The type of content that is embedded in this point. */
		type?: string | null;
		/** The URL of the embedded content, if one exists. */
		url?: string | null;
		/** Any additional information about the embedded content. Only used at this time to store OpenGraph metadata. This field will be null for non-OpenGraph embeds. */
		data?: Record<string, MattermostJsonValue> | null;
	}> | null;
	/** The custom emojis that appear in this point or have been used in reactions to this post. This field will be null if the post does not contain custom emojis. */
	emojis?: Array<MattermostEmoji> | null;
	/** The FileInfo objects for any files attached to the post. This field will be null if the post does not have any file attachments. */
	files?: Array<MattermostFileInfo> | null;
	/** An object mapping the URL of an external image to an object containing the dimensions of that image. This field will be null if the post or its embedded content does not reference any external images. */
	images?: Record<string, MattermostJsonValue> | null;
	/** Any reactions made to this point. This field will be null if no reactions have been made to this post. */
	reactions?: Array<MattermostReaction> | null;
	/** Post priority set for this post. This field will be null if no priority metadata has been set. */
	priority?: MattermostPostPriority | null;
	/** Any acknowledgements made to this point. */
	acknowledgements?: Array<MattermostPostAcknowledgement> | null;
	/** The property values attached to this post for the property group named in the `propertyGroup` query parameter. Present only when that parameter was supplied, the lookup succeeded, and the post has at least one value in that group. */
	property_values?: Array<MattermostPropertyValue> | null;
	/** Present on every post the `propertyGroup` query parameter asked to hydrate, and omitted otherwise. Deleted posts and burn-on-read posts the caller has not revealed are never hydrated, so they omit it even when `propertyGroup` is set. `false` means the lookup succeeded, so an absent… */
	property_values_unavailable?: boolean | null;
};

/** Priority metadata associated with a post or draft. */
export type MattermostPostPriority = {
	/** The priority label of a post, either empty, important, or urgent. */
	priority?: string | null;
	/** Whether the post author has requested acknowledgements. */
	requested_ack?: boolean | null;
	/** Whether persistent notifications are enabled for the post. */
	persistent_notifications?: boolean | null;
};

export type MattermostPreference = {
	/** The ID of the user that owns this preference */
	user_id?: string | null;
	category?: string | null;
	name?: string | null;
	value?: string | null;
};

export type MattermostPropertyField = {
	id?: string | null;
	group_id?: string | null;
	/** The name of the field. In the `access_control` group it's used in access rule expressions, so it must match `^[A-Za-z_][A-Za-z0-9_]*$` and not be a CEL reserved word (422 otherwise). */
	name?: string | null;
	/** The type of property. `rank` is a select with ordered options; `graph` is a multiselect whose options can sit below other options. A field can't be converted to or from `graph`. */
	type?: string | null;
	/** The type of object this property applies to */
	object_type?: string | null;
	/** Additional attributes. In the `access_control` group, `display_name` is the label shown in the UI, up to 255 characters (400 otherwise). `options` lists a field's options. Above 1000 options, reads omit it and set `options_count` and `options_omitted`, writes can't supply it (400), and the… */
	attrs?: Record<string, MattermostJsonValue> | null;
	/** The ID of the target (empty for system-level, team ID for team-level, channel ID for channel-level) */
	target_id?: string | null;
	/** The scope level (system, team, channel) */
	target_type?: string | null;
	/** Whether this field is protected from API modification */
	protected?: boolean | null;
	/** Permission level for editing (and deleting) the field definition. `creator` resolves to the field's `created_by`, in addition to everyone `admin` grants, and is only valid on fields whose object type is `post` or `channel`. */
	permission_field?: string | null;
	/** Permission level for setting values on objects. `creator` resolves to the creator of the object the value is attached to (a post's author, a channel's creator), in addition to everyone `admin` grants, and is only valid on fields whose object type is `post` or `channel`. */
	permission_values?: string | null;
	/** Permission level for managing options on select/multiselect fields. `creator` resolves to the field's `created_by`, in addition to everyone `admin` grants, and is only valid on fields whose object type is `post` or `channel`. */
	permission_options?: string | null;
	/** The ID of the template field this field is linked to, or null. A linked field inherits its type and options and can't change them. Set only at creation; patch to an empty string to unlink. */
	linked_field_id?: string | null;
	create_at?: number | null;
	update_at?: number | null;
	delete_at?: number | null;
	/** User ID of the user who created this property field */
	created_by?: string | null;
	/** User ID of the user who last updated this property field */
	updated_by?: string | null;
};

/** One option of a property field, as the property field options endpoints read and write it. */
export type MattermostPropertyFieldOption = {
	/** The option ID. Assigned by the server when the option is created; don't send it when creating an option. Required when updating one. */
	id?: string | null;
	/** The option name. Required on every write. Names are unique among the options a field has, including options it inherits from a template. */
	name?: string | null;
	/** The option color. Left as it was when omitted on an update. */
	color?: string | null;
	/** Additional attributes of the option. Can't contain the keys `id`, `name`, `color` or `rank`. Left as they were when omitted on an update. */
	attrs?: Record<string, MattermostJsonValue> | null;
	/** `graph` fields only: the names of up to 100 options directly above this one; none makes it top-level. Omitting it on an update keeps the current parents. A cycle or a hierarchy deeper than 100 levels returns 400. */
	parents?: Array<string> | null;
	/** `true` when the option is inherited from the linked template, where it must be changed. Ignored on writes. */
	read_only?: boolean | null;
	/** When the option was created. Ignored on writes. */
	create_at?: number | null;
};

/** One page of a property field's options. */
export type MattermostPropertyFieldOptionPage = {
	options?: Array<MattermostPropertyFieldOption> | null;
	/** Whether more options follow. Keep requesting pages while this is `true`; a short or empty page doesn't mean the listing has ended. */
	has_more?: boolean | null;
	/** Pass as `cursor_create_at` to get the next page. */
	next_cursor_create_at?: number | null;
	/** Pass as `cursor_id` to get the next page. */
	next_cursor_id?: string | null;
};

export type MattermostPropertyFieldValueCount = {
	/** Live, non-empty values stored for the field across every target. Empty is null, an empty string, or an empty array. Soft-deleted rows are excluded. */
	count?: number | null;
};

export type MattermostPropertyValue = {
	id?: string | null;
	target_id?: string | null;
	target_type?: string | null;
	group_id?: string | null;
	field_id?: string | null;
	/** The property's value. A string for `text` and `date`, an option ID for `select` and `rank`, a user ID for `user`, and an array of option IDs or user IDs for `multiselect`, `graph` and `multiuser`. `number` stores a JSON number, and `checkbox` a JSON boolean. */
	value?: MattermostJsonValue | null;
	create_at?: number | null;
	update_at?: number | null;
	delete_at?: number | null;
	/** User ID of the user who created this property value */
	created_by?: string | null;
	/** User ID of the user who last updated this property value */
	updated_by?: string | null;
};

export type MattermostReaction = {
	/** The ID of the user that made this reaction */
	user_id?: string | null;
	/** The ID of the post to which this reaction was made */
	post_id?: string | null;
	/** The name of the emoji that was used for this reaction */
	emoji_name?: string | null;
	/** The time in milliseconds this reaction was made */
	create_at?: number | null;
};

export type MattermostRecap = {
	/** Unique identifier for the recap */
	id?: string | null;
	/** ID of the user who created the recap */
	user_id?: string | null;
	/** AI-generated title for the recap (max 5 words) */
	title?: string | null;
	/** The time in milliseconds the recap was created */
	create_at?: number | null;
	/** The time in milliseconds the recap was last updated */
	update_at?: number | null;
	/** The time in milliseconds the recap was deleted */
	delete_at?: number | null;
	/** The time in milliseconds the recap was marked as read */
	read_at?: number | null;
	/** The time in milliseconds the recap was marked as viewed (set in bulk when the recaps page is opened) */
	viewed_at?: number | null;
	/** Total number of messages summarized across all channels */
	total_message_count?: number | null;
	/** Current status of the recap job */
	status?: string | null;
	/** ID of the AI agent/bot used to generate this recap */
	bot_id?: string | null;
	/** List of channel summaries included in this recap */
	channels?: Array<MattermostRecapChannel> | null;
};

export type MattermostRecapChannel = {
	/** Unique identifier for the recap channel */
	id?: string | null;
	/** ID of the parent recap */
	recap_id?: string | null;
	/** ID of the channel that was summarized */
	channel_id?: string | null;
	/** Display name of the channel */
	channel_name?: string | null;
	/** Key discussion points and important information from the channel */
	highlights?: Array<string> | null;
	/** Tasks, todos, and action items mentioned in the channel */
	action_items?: Array<string> | null;
	/** IDs of the posts used to generate this summary */
	source_post_ids?: Array<string> | null;
	/** The time in milliseconds the recap channel was created */
	create_at?: number | null;
};

/** The current user's recap limit status including usage and cooldown information */
export type MattermostRecapLimitStatus = {
	effective_limits?: MattermostEffectiveRecapLimits | null;
	daily?: MattermostDailyUsageStatus | null;
	cooldown?: MattermostCooldownStatus | null;
};

export type MattermostRole = {
	/** The unique identifier of the role. */
	id?: string | null;
	/** The unique name of the role, used when assigning roles to users/groups in contexts. */
	name?: string | null;
	/** The human readable name for the role. */
	display_name?: string | null;
	/** A human readable description of the role. */
	description?: string | null;
	/** A list of the unique names of the permissions this role grants. */
	permissions?: Array<string> | null;
	/** indicates if this role is managed by a scheme (true), or is a custom stand-alone role (false). */
	scheme_managed?: boolean | null;
};

export type MattermostScheduledPost = {
	id?: string | null;
	/** The time in milliseconds a scheduled post was created */
	create_at?: number | null;
	/** The time in milliseconds a scheduled post was last updated */
	update_at?: number | null;
	user_id?: string | null;
	channel_id?: string | null;
	root_id?: string | null;
	message?: string | null;
	props?: Record<string, MattermostJsonValue> | null;
	file_ids?: Array<string> | null;
	/** The time in milliseconds a scheduled post is scheduled to be sent at */
	scheduled_at?: number | null;
	/** The time in milliseconds a scheduled post was processed at */
	processed_at?: number | null;
	/** Explains the error behind why a scheduled post could not have been sent */
	error_code?: string | null;
	/** Empty for a one-time schedule, or `weekly` for a recurring weekly schedule in `repeat_timezone`. */
	repeat_type?: string | null;
	/** IANA timezone name (for example `America/New_York`) used to interpret weekly recurrence; required when `repeat_type` is `weekly`. */
	repeat_timezone?: string | null;
	metadata?: MattermostPostMetadata | null;
};

export type MattermostScheduledRecap = {
	/** Unique identifier for the scheduled recap */
	id?: string | null;
	/** The ID of the user who owns this scheduled recap */
	user_id?: string | null;
	/** Title for the scheduled recap */
	title?: string | null;
	/** Bitmask for days of the week the recap should run. Sun=1, Mon=2, Tue=4, Wed=8, Thu=16, Fri=32, Sat=64. */
	days_of_week?: number | null;
	/** Time of day in HH:MM format (e.g., "09:00") */
	time_of_day?: string | null;
	/** IANA timezone (e.g., "America/New_York") */
	timezone?: string | null;
	/** The lookback period for the recap content */
	time_period?: string | null;
	/** The next scheduled execution time in UTC milliseconds */
	next_run_at?: number | null;
	/** The last execution time in UTC milliseconds */
	last_run_at?: number | null;
	/** Number of times this schedule has executed */
	run_count?: number | null;
	/** How channels are selected for the recap */
	channel_mode?: string | null;
	/** List of channel IDs to include (when channel_mode is "specific") */
	channel_ids?: Array<string> | null;
	/** Custom AI instructions for the recap */
	custom_instructions?: string | null;
	/** ID of the AI agent to use for generating the recap */
	agent_id?: string | null;
	/** Whether the recap runs on a recurring schedule or just once */
	is_recurring?: boolean | null;
	/** Whether the scheduled recap is active (false when paused) */
	enabled?: boolean | null;
	/** The time in milliseconds the scheduled recap was created */
	create_at?: number | null;
	/** The time in milliseconds the scheduled recap was last updated */
	update_at?: number | null;
	/** The time in milliseconds the scheduled recap was soft-deleted (0 if not deleted) */
	delete_at?: number | null;
};

export type MattermostServerLimits = {
	/** The maximum number of users allowed on server */
	maxUsersLimit?: number | null;
	/** The number of active users in the server */
	activeUserCount?: number | null;
};

/** User's sidebar category */
export type MattermostSidebarCategory = {
	id?: string | null;
	user_id?: string | null;
	team_id?: string | null;
	display_name?: string | null;
	type?: string | null;
};

/** User's sidebar category with it's channels */
export type MattermostSidebarCategoryWithChannels = {
	id?: string | null;
	user_id?: string | null;
	team_id?: string | null;
	display_name?: string | null;
	type?: string | null;
	channel_ids?: Array<string> | null;
};

export type MattermostStatus = {
	user_id?: string | null;
	status?: string | null;
	manual?: boolean | null;
	last_activity_at?: number | null;
};

export type MattermostStatusOK = {
	/** Will contain "ok" if the request was successful and there was nothing else to return */
	status?: string | null;
};

export type MattermostSystemStatusResponse = {
	/** Latest Android version supported */
	AndroidLatestVersion?: string | null;
	/** Minimum Android version supported */
	AndroidMinVersion?: string | null;
	/** Latest desktop version supported */
	DesktopLatestVersion?: string | null;
	/** Minimum desktop version supported */
	DesktopMinVersion?: string | null;
	/** Latest iOS version supported */
	IosLatestVersion?: string | null;
	/** Minimum iOS version supported */
	IosMinVersion?: string | null;
	/** Status of database ("OK" or "UNHEALTHY"). Included when get_server_status parameter set. */
	database_status?: string | null;
	/** Status of filestore ("OK" or "UNHEALTHY"). Included when get_server_status parameter set. */
	filestore_status?: string | null;
	/** Status of server ("OK" or "UNHEALTHY"). Included when get_server_status parameter set. */
	status?: string | null;
	/** Whether the device id provided can receive notifications ("true", "false" or "unknown"). Included when device_id parameter set. */
	CanReceiveNotifications?: string | null;
};

export type MattermostTeam = {
	id?: string | null;
	/** The time in milliseconds a team was created */
	create_at?: number | null;
	/** The time in milliseconds a team was last updated */
	update_at?: number | null;
	/** The time in milliseconds a team was deleted */
	delete_at?: number | null;
	display_name?: string | null;
	name?: string | null;
	description?: string | null;
	email?: string | null;
	type?: string | null;
	allowed_domains?: string | null;
	invite_id?: string | null;
	allow_open_invite?: boolean | null;
	/** The data retention policy to which this team has been assigned. If no such policy exists, or the caller does not have the `sysconsole_read_compliance_data_retention` permission, this field will be null. */
	policy_id?: string | null;
};

export type MattermostTeamExists = {
	exists?: boolean | null;
};

export type MattermostTeamMember = {
	/** The ID of the team this member belongs to. */
	team_id?: string | null;
	/** The ID of the user this member relates to. */
	user_id?: string | null;
	/** The complete list of roles assigned to this team member, as a space-separated list of role names, including any roles granted implicitly through permissions schemes. */
	roles?: string | null;
	/** The time in milliseconds that this team member was deleted. */
	delete_at?: number | null;
	/** Whether this team member holds the default user role defined by the team's permissions scheme. */
	scheme_user?: boolean | null;
	/** Whether this team member holds the default admin role defined by the team's permissions scheme. */
	scheme_admin?: boolean | null;
	/** The list of roles explicitly assigned to this team member, as a space separated list of role names. This list does *not* include any roles granted implicitly through permissions schemes. */
	explicit_roles?: string | null;
};

export type MattermostTeamStats = {
	team_id?: string | null;
	total_member_count?: number | null;
};

export type MattermostTeamUnread = {
	team_id?: string | null;
	msg_count?: number | null;
	mention_count?: number | null;
};

export type MattermostTermsOfService = {
	/** The unique identifier of the terms of service. */
	id?: string | null;
	/** The time at which the terms of service was created. */
	create_at?: number | null;
	/** The unique identifier of the user who created these terms of service. */
	user_id?: string | null;
	/** The text of terms of service. Supports Markdown. */
	text?: string | null;
};

export type MattermostTimezone = {
	/** Set to "true" to use the browser/system timezone, "false" to set manually. Defaults to "true". */
	useAutomaticTimezone?: string | null;
	/** Value when setting manually the timezone, i.e. "Europe/Berlin". */
	manualTimezone?: string | null;
	/** This value is set automatically when the "useAutomaticTimezone" is set to "true". */
	automaticTimezone?: string | null;
};

export type MattermostUpdateChannelBookmarkResponse = {
	updated?: MattermostChannelBookmarkWithFileInfo | null;
	deleted?: MattermostChannelBookmarkWithFileInfo | null;
};

/** an object containing information used to keep track of a file upload. */
export type MattermostUploadSession = {
	/** The unique identifier for the upload. */
	id?: string | null;
	/** The type of the upload. */
	type?: string | null;
	/** The time the upload was created in milliseconds. */
	create_at?: number | null;
	/** The ID of the user performing the upload. */
	user_id?: string | null;
	/** The ID of the channel to upload to. */
	channel_id?: string | null;
	/** The name of the file to upload. */
	filename?: string | null;
	/** The size of the file to upload in bytes. */
	file_size?: number | null;
	/** The amount of data uploaded in bytes. */
	file_offset?: number | null;
};

export type MattermostUser = {
	id?: string | null;
	/** The time in milliseconds a user was created */
	create_at?: number | null;
	/** The time in milliseconds a user was last updated */
	update_at?: number | null;
	/** The time in milliseconds a user was deleted */
	delete_at?: number | null;
	username?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	nickname?: string | null;
	email?: string | null;
	email_verified?: boolean | null;
	auth_service?: string | null;
	roles?: string | null;
	locale?: string | null;
	notify_props?: MattermostUserNotifyProps | null;
	props?: Record<string, MattermostJsonValue> | null;
	last_password_update?: number | null;
	last_picture_update?: number | null;
	failed_attempts?: number | null;
	mfa_active?: boolean | null;
	timezone?: MattermostTimezone | null;
	/** ID of accepted terms of service, if any. This field is not present if empty. */
	terms_of_service_id?: string | null;
	/** The time in milliseconds the user accepted the terms of service */
	terms_of_service_create_at?: number | null;
};

export type MattermostUserAuthData = {
	/** Service-specific authentication data. Required and must be non-empty for external authentication services. Omit this field when `auth_service` is `email`. */
	auth_data?: string | null;
	/** The authentication service such as "email", "gitlab", or "ldap". Use "email" with omitted `auth_data` to clear external authentication. */
	auth_service?: string | null;
};

export type MattermostUserAutocomplete = {
	/** A list of users that are the main result of the query */
	users?: Array<MattermostUser> | null;
	/** A special case list of users returned when autocompleting in a specific channel. Omitted when empty or not relevant */
	out_of_channel?: Array<MattermostUser> | null;
};

export type MattermostUserNotifyProps = {
	/** Set to "true" to enable email notifications, "false" to disable. Defaults to "true". */
	email?: string | null;
	/** Set to "all" to receive push notifications for all activity, "mention" for mentions and direct messages only, and "none" to disable. Defaults to "mention". */
	push?: string | null;
	/** Set to "all" to receive desktop notifications for all activity, "mention" for mentions and direct messages only, and "none" to disable. Defaults to "all". */
	desktop?: string | null;
	/** Set to "true" to enable sound on desktop notifications, "false" to disable. Defaults to "true". */
	desktop_sound?: string | null;
	/** A comma-separated list of words to count as mentions. Defaults to username and @username. */
	mention_keys?: string | null;
	/** Set to "true" to enable channel-wide notifications (@channel, @all, etc.), "false" to disable. Defaults to "true". */
	channel?: string | null;
	/** Set to "true" to enable mentions for first name. Defaults to "true" if a first name is set, "false" otherwise. */
	first_name?: string | null;
	/** The message sent to users when they are auto-responded to. Defaults to "". */
	auto_responder_message?: string | null;
	/** Set to "all" to enable mobile push notifications for followed threads and "none" to disable. Defaults to "all". */
	push_threads?: string | null;
	/** Set to "any" to enable notifications for comments to any post you have replied to, "root" for comments on your posts, and "never" to disable. Only affects users with collapsed reply threads disabled. Defaults to "never". */
	comments?: string | null;
	/** Set to "all" to enable desktop notifications for followed threads and "none" to disable. Defaults to "all". */
	desktop_threads?: string | null;
	/** Set to "all" to enable email notifications for followed threads and "none" to disable. Defaults to "all". */
	email_threads?: string | null;
};

export type MattermostUserReport = {
	id?: string | null;
	/** The time in milliseconds a user was created */
	create_at?: number | null;
	/** The time in milliseconds a user was last updated */
	update_at?: number | null;
	/** The time in milliseconds a user was deleted */
	delete_at?: number | null;
	username?: string | null;
	auth_data?: string | null;
	auth_service?: string | null;
	email?: string | null;
	nickname?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	position?: string | null;
	roles?: string | null;
	locale?: string | null;
	timezone?: MattermostTimezone | null;
	disable_welcome_email?: boolean | null;
	/** Last time the user was logged in */
	last_login?: number | null;
	/** Last time the user's status was updated */
	last_status_at?: number | null;
	/** Last time the user made a post within the given date range */
	last_post_date?: number | null;
	/** Total number of days a user posted within the given date range */
	days_active?: number | null;
	/** Total number of posts made by a user within the given date range */
	total_posts?: number | null;
};

export type MattermostUserTermsOfService = {
	/** The unique identifier of the user who performed this terms of service action. */
	user_id?: string | null;
	/** The unique identifier of the terms of service the action was performed on. */
	terms_of_service_id?: string | null;
	/** The time in milliseconds that this action was performed. */
	create_at?: number | null;
};

/** a thread that user is following */
export type MattermostUserThread = {
	/** ID of the post that is this thread's root */
	id?: string | null;
	/** number of replies in this thread */
	reply_count?: number | null;
	/** timestamp of the last post to this thread */
	last_reply_at?: number | null;
	/** timestamp of the last time the user viewed this thread */
	last_viewed_at?: number | null;
	/** list of users participating in this thread. only includes IDs unless 'extended' was set to 'true' */
	participants?: Array<MattermostUser> | null;
	post?: MattermostPost | null;
};

export type MattermostUserThreads = {
	/** Total number of threads (used for paging) */
	total?: number | null;
	/** Array of threads */
	threads?: Array<MattermostUserThread> | null;
};

export type MattermostUsersStats = {
	total_users_count?: number | null;
};

export type MattermostOperationInputs = {
	'bookmarks.createChannelBookmark': {
		/** Channel GUID */
		channel_id: string;
		/** The ID of the file associated with the channel bookmark. Required for bookmarks of type 'file' */
		file_id?: string;
		/** The name of the channel bookmark */
		display_name: string;
		/** The URL associated with the channel bookmark. Required for bookmarks of type 'link' */
		link_url?: string;
		/** The URL of the image associated with the channel bookmark. Optional, only applies for bookmarks of type 'link' */
		image_url?: string;
		/** The emoji of the channel bookmark */
		emoji?: string;
		/** * `link` for channel bookmarks that reference a link. `link_url` is required * `file` for channel bookmarks that reference a file. `file_id` is required */
		type: 'link' | 'file';
	};
	'bookmarks.deleteChannelBookmark': {
		/** Channel GUID */
		channel_id: string;
		/** Bookmark GUID */
		bookmark_id: string;
	};
	'bookmarks.listChannelBookmarksForChannel': {
		/** Channel GUID */
		channel_id: string;
		/** Timestamp to filter the bookmarks with. If set, the endpoint returns bookmarks that have been added, updated or deleted since its value */
		bookmarks_since?: number;
	};
	'bookmarks.updateChannelBookmark': {
		/** Channel GUID */
		channel_id: string;
		/** Bookmark GUID */
		bookmark_id: string;
		/** The ID of the file associated with the channel bookmark. Required for bookmarks of type 'file' */
		file_id?: string;
		/** The name of the channel bookmark */
		display_name?: string;
		/** The order of the channel bookmark */
		sort_order?: number;
		/** The URL associated with the channel bookmark. Required for type bookmarks of type 'link' */
		link_url?: string;
		/** The URL of the image associated with the channel bookmark */
		image_url?: string;
		/** The emoji of the channel bookmark */
		emoji?: string;
		/** * `link` for channel bookmarks that reference a link. `link_url` is required * `file` for channel bookmarks that reference a file. `file_id` is required */
		type?: 'link' | 'file';
	};
	'bookmarks.updateChannelBookmarkSortOrder': {
		/** Channel GUID */
		channel_id: string;
		/** Bookmark GUID */
		bookmark_id: string;
		/** The new sort order for the Channel Bookmark */
		data?: number;
	};
	'bots.assignBot': {
		/** Bot user ID */
		bot_user_id: string;
		/** The user ID to assign the bot to. */
		user_id: string;
	};
	'bots.convertBotToUser': {
		/** Bot user ID */
		bot_user_id: string;
		/** Whether to give the user the system admin role. */
		set_system_admin?: boolean;
		email?: string;
		username?: string;
		password?: string;
		first_name?: string;
		last_name?: string;
		nickname?: string;
		locale?: string;
		position?: string;
		props?: Record<string, MattermostJsonValue>;
		notify_props?: MattermostUserNotifyPropsInput;
	};
	'bots.create': {
		username: string;
		display_name?: string;
		description?: string;
	};
	'bots.disableBot': {
		/** Bot user ID */
		bot_user_id: string;
	};
	'bots.enableBot': {
		/** Bot user ID */
		bot_user_id: string;
	};
	'bots.get': {
		/** Bot user ID */
		bot_user_id: string;
		/** If deleted bots should be returned. */
		include_deleted?: boolean;
	};
	'bots.list': {
		/** The page to select. */
		page?: number;
		per_page?: number;
		/** If deleted bots should be returned. */
		include_deleted?: boolean;
		/** When true, only orphaned bots will be returned. A bot is considered orphaned if its owner has been deactivated. */
		only_orphaned?: boolean;
	};
	'bots.patch': {
		/** Bot user ID */
		bot_user_id: string;
		username: string;
		display_name?: string;
		description?: string;
	};
	'channels.addMember': {
		/** The channel ID */
		channel_id: string;
		/** The ID of user to add into the channel, for backwards compatibility. */
		user_id?: string;
		/** The IDs of users to add into the channel, required if 'user_id' doess not exist. */
		user_ids?: Array<string>;
		/** The ID of root post where link to add channel member originates */
		post_root_id?: string;
	};
	'channels.autocompleteChannelsForTeam': {
		/** Team GUID */
		team_id: string;
		/** Name or display name */
		name: string;
	};
	'channels.autocompleteChannelsForTeamForSearch': {
		/** Team GUID */
		team_id: string;
		/** Name or display name */
		name: string;
	};
	'channels.channelMembersMinusGroupMembers': {
		/** Channel GUID */
		channel_id: string;
		/** A comma-separated list of group ids. */
		group_ids: string;
		/** The page to select. */
		page?: number;
		per_page?: number;
	};
	'channels.convertGroupMessageToChannel': {
		/** Group message channel ID */
		channel_id: string;
		team_id: string;
		/** The unique handle for the converted channel */
		name?: string;
		/** The display name of the converted channel */
		display_name?: string;
		/** Channel attribute values to set with the converted channel (minimum server version 12.2). Each `field_id` must be a channel attribute: a field in the `access_control` property group with `object_type` `channel` and `target_type` `system`. A required attribute the caller can set needs a value,… */
		property_values?: Array<{
			/** The ID of the channel attribute field */
			field_id: string;
			/** The value to set: an option ID for a select or ranked attribute, an array of option IDs for a multiselect or hierarchical attribute, or a string for a text attribute. */
			value: MattermostJsonValue;
		}>;
	};
	'channels.create': {
		/** The team ID of the team to create the channel on */
		team_id: string;
		/** The unique handle for the channel, will be present in the channel URL */
		name: string;
		/** The non-unique UI name for the channel */
		display_name: string;
		/** A short description of the purpose of the channel */
		purpose?: string;
		/** Markdown-formatted text to display in the header of the channel */
		header?: string;
		/** 'O' for a public channel, 'P' for a private channel */
		type: string;
		/** The name of the managed category to assign this channel to. Requires an Enterprise license and the `ManagedChannelCategories` feature flag to be enabled. */
		managed_category_name?: string;
		/** Default sidebar category name for members when joining this channel. Requires `EnableChannelCategorySorting` to be enabled on the server. */
		default_category_name?: string;
		/** Channel attribute values to set when the channel is created (minimum server version 12.0). Each `field_id` must be a channel attribute: a field in the `access_control` property group with `object_type` `channel` and `target_type` `system`. Returns 400 for an unknown or repeated `field_id` or an… */
		property_values?: Array<{
			/** The ID of the channel attribute field */
			field_id: string;
			/** The value to set: an option ID for a select or ranked attribute, an array of option IDs for a multiselect or hierarchical attribute, or a string for a text attribute. */
			value: MattermostJsonValue;
		}>;
	};
	'channels.createDirectChannel': {
		data: Array<string>;
	};
	'channels.createGroupChannel': {
		data: Array<string>;
	};
	'channels.createSidebarCategoryForTeamForUser': {
		/** Team GUID */
		team_id: string;
		/** User GUID */
		user_id: string;
		id?: string;
		display_name?: string;
		type?: 'channels' | 'custom' | 'direct_messages' | 'favorites';
	};
	'channels.delete': {
		/** Channel GUID */
		channel_id: string;
	};
	'channels.get': {
		/** Channel GUID */
		channel_id: string;
	};
	'channels.getByName': {
		/** Team GUID */
		team_id: string;
		/** Channel Name */
		channel_name: string;
		/** Defines if deleted channels should be returned or not (Mattermost Server 5.26.0+) */
		include_deleted?: boolean;
	};
	'channels.getByNameForTeamName': {
		/** Team Name */
		team_name: string;
		/** Channel Name */
		channel_name: string;
		/** Defines if deleted channels should be returned or not (Mattermost Server 5.26.0+) */
		include_deleted?: boolean;
	};
	'channels.getForUser': {
		/** The ID of the user. This can also be "me" which will point to the current user. */
		user_id: string;
		/** Filters the deleted channels by this time in epoch format. Does not have any effect if include_deleted is set to false. */
		last_delete_at?: number;
		/** Defines if deleted channels should be returned or not */
		include_deleted?: boolean;
	};
	'channels.getGroupMessageMembersCommonTeams': {
		/** Channel GUID */
		channel_id: string;
	};
	'channels.getManagedCategories': {
		/** Team ID */
		team_id: string;
	};
	'channels.getMember': {
		/** Channel GUID */
		channel_id: string;
		/** User GUID */
		user_id: string;
	};
	'channels.getMemberCount': {
		data: Array<string>;
	};
	'channels.getMemberCountsByGroup': {
		/** Channel GUID */
		channel_id: string;
		/** Defines if member timezone counts should be returned or not */
		include_timezones?: boolean;
	};
	'channels.getMembersByIds': {
		/** Channel GUID */
		channel_id: string;
		data: Array<string>;
	};
	'channels.getMembersForUser': {
		/** User GUID */
		user_id: string;
		/** Team GUID */
		team_id: string;
	};
	'channels.getMembersTimezones': {
		/** Channel GUID */
		channel_id: string;
	};
	'channels.getModerations': {
		/** Channel GUID */
		channel_id: string;
	};
	'channels.getPinnedPosts': {
		/** Channel GUID */
		channel_id: string;
	};
	'channels.getRecommendedChannelsForTeam': {
		/** Team GUID */
		team_id: string;
	};
	'channels.getSidebarCategoriesForTeamForUser': {
		/** Team GUID */
		team_id: string;
		/** User GUID */
		user_id: string;
	};
	'channels.getSidebarCategoryForTeamForUser': {
		/** Team GUID */
		team_id: string;
		/** User GUID */
		user_id: string;
		/** Category GUID */
		category_id: string;
	};
	'channels.getSidebarCategoryOrderForTeamForUser': {
		/** Team GUID */
		team_id: string;
		/** User GUID */
		user_id: string;
	};
	'channels.getStats': {
		/** Channel GUID */
		channel_id: string;
	};
	'channels.getUnread': {
		/** User GUID */
		user_id: string;
		/** Channel GUID */
		channel_id: string;
	};
	'channels.list': {
		/** A group id to exclude channels that are associated with that group via GroupChannel records. This can also be left blank with `not_associated_to_group=`. */
		not_associated_to_group?: string;
		/** The page to select. */
		page?: number;
		per_page?: number;
		/** Whether to exclude default channels (ex Town Square, Off-Topic) from the results. */
		exclude_default_channels?: boolean;
		/** Include channels that have been archived. This correlates to the `DeleteAt` flag being set in the database. */
		include_deleted?: boolean;
		/** Appends a total count of returned channels inside the response object - ex: `{ "channels": [], "total_count" : 0 }`. */
		include_total_count?: boolean;
		/** If set to true, channels which are part of a data retention policy will be excluded. The `sysconsole_read_compliance` permission is required to use this parameter. __Minimum server version__: 5.35 */
		exclude_policy_constrained?: boolean;
	};
	'channels.listDeletedChannelsForTeam': {
		/** Team GUID */
		team_id: string;
		/** The page to select. */
		page?: number;
		per_page?: number;
	};
	'channels.listForUser': {
		/** User GUID */
		user_id: string;
		/** Team GUID */
		team_id: string;
		/** Defines if deleted channels should be returned or not */
		include_deleted?: boolean;
		/** Filters the deleted channels by this time in epoch format. Does not have any effect if include_deleted is set to false. */
		last_delete_at?: number;
	};
	'channels.listMembers': {
		/** Channel GUID */
		channel_id: string;
		/** The page to select. */
		page?: number;
		per_page?: number;
	};
	'channels.listPrivateChannelsForTeam': {
		/** Team GUID */
		team_id: string;
		/** The page to select. */
		page?: number;
		per_page?: number;
	};
	'channels.listPublic': {
		/** Team GUID */
		team_id: string;
		/** The page to select. */
		page?: number;
		per_page?: number;
	};
	'channels.listPublicChannelsByIdsForTeam': {
		/** Team GUID */
		team_id: string;
		data: Array<string>;
	};
	'channels.markAllDirectMessagesRead': {
		/** User ID to mark messages as read for */
		user_id: string;
	};
	'channels.markAllTeamChannelsRead': {
		/** User ID to mark channels as read for */
		user_id: string;
		/** Team ID to mark all channels as read in */
		team_id: string;
	};
	'channels.markChannelsReadForUser': {
		/** User ID to mark channels read for */
		user_id: string;
		data: Array<string>;
	};
	'channels.moveChannel': {
		/** Channel GUID */
		channel_id: string;
		team_id: string;
		/** Remove members those are not member of target team before moving the channel. */
		force?: boolean;
	};
	'channels.patch': {
		/** Channel ID */
		channel_id: string;
		/** The unique handle for the channel, will be present in the channel URL. Cannot be updated for direct or group message channels. Cannot be changed for the default channel (e.g. Town Square). */
		name?: string;
		/** The non-unique UI name for the channel. Cannot be updated for direct or group message channels. */
		display_name?: string;
		/** A short description of the purpose of the channel. Cannot be updated for direct or group message channels. */
		purpose?: string;
		/** Markdown-formatted text to display in the header of the channel */
		header?: string;
		/** When true, only members of the linked LDAP groups can join the channel. Only applicable to public and private channels. Changing it requires `manage_channel_roles`, and it can only be set to true when at least one group is linked to the channel. */
		group_constrained?: boolean;
		/** Enable or disable automatic message translation in the channel. Requires the auto-translation feature and appropriate channel permission. May be restricted for direct and group message channels by server configuration. */
		autotranslation?: boolean;
		banner_info?: MattermostChannelBannerInput;
		/** The name of the managed category to assign this channel to. Set to an empty string to clear. Requires an Enterprise license and the `ManagedChannelCategories` feature flag to be enabled. */
		managed_category_name?: string;
		/** Default sidebar category name for members when joining this channel. Set to an empty string to clear. Requires `EnableChannelCategorySorting` to be enabled on the server. */
		default_category_name?: string;
	};
	'channels.patchModerations': {
		/** Channel GUID */
		channel_id: string;
		name?: string;
		roles?: MattermostChannelModeratedRolesPatchInput;
	};
	'channels.removeSidebarCategoryForTeamForUser': {
		/** Team GUID */
		team_id: string;
		/** User GUID */
		user_id: string;
		/** Category GUID */
		category_id: string;
	};
	'channels.removeUserFromChannel': {
		/** Channel GUID */
		channel_id: string;
		/** User GUID */
		user_id: string;
	};
	'channels.restoreChannel': {
		/** Channel GUID */
		channel_id: string;
		/** Channel attribute values to set with the restored channel (minimum server version 12.2). Each `field_id` must be a channel attribute: a field in the `access_control` property group with `object_type` `channel` and `target_type` `system`. A required attribute the caller can set needs a value,… */
		property_values?: Array<{
			/** The ID of the channel attribute field */
			field_id: string;
			/** The value to set: an option ID for a select or ranked attribute, an array of option IDs for a multiselect or hierarchical attribute, or a string for a text attribute. */
			value: MattermostJsonValue;
		}>;
	};
	'channels.searchAllChannels': {
		/** Is the request from system_console. If this is set to true, it filters channels by the logged in user. */
		system_console?: boolean;
		/** The string to search in the channel name, display name, and purpose. */
		term: string;
		/** A group id to exclude channels that are associated to that group via GroupChannel records. */
		not_associated_to_group?: string;
		/** Exclude default channels from the results by setting this parameter to true. */
		exclude_default_channels?: boolean;
		/** Filters results to channels belonging to the given team ids __Minimum server version__: 5.26 */
		team_ids?: Array<string>;
		/** Filters results to only return channels constrained to a group __Minimum server version__: 5.26 */
		group_constrained?: boolean;
		/** Filters results to exclude channels constrained to a group __Minimum server version__: 5.26 */
		exclude_group_constrained?: boolean;
		/** Filters results to only return Public / Open channels, can be used in conjunction with `private` to return both `public` and `private` channels __Minimum server version__: 5.26 */
		public?: boolean;
		/** Filters results to only return Private channels, can be used in conjunction with `public` to return both `private` and `public` channels __Minimum server version__: 5.26 */
		private?: boolean;
		/** Filters results to only return deleted / archived channels __Minimum server version__: 5.26 */
		deleted?: boolean;
		/** The page number to return, if paginated. If this parameter is not present with the `per_page` parameter then the results will be returned un-paged. */
		page?: string;
		/** The number of entries to return per page, if paginated. If this parameter is not present with the `page` parameter then the results will be returned un-paged. */
		per_page?: string;
		/** If set to true, only channels which do not have a granular retention policy assigned to them will be returned. The `sysconsole_read_compliance_data_retention` permission is required to use this parameter. __Minimum server version__: 5.35 */
		exclude_policy_constrained?: boolean;
		/** If set to true, returns channels where given search 'term' matches channel ID. __Minimum server version__: 5.35 */
		include_search_by_id?: boolean;
		/** If set to true, only returns channels that are local to this server. __Minimum server version__: 10.2 */
		exclude_remote?: boolean;
	};
	'channels.searchChannels': {
		/** Team GUID */
		team_id: string;
		/** The search term to match against the name or display name of channels */
		term: string;
	};
	'channels.searchGroupChannels': {
		/** The search term to match against the members' usernames of the group channels */
		term: string;
	};
	'channels.setChannelMembers': {
		/** Channel GUID */
		channel_id: string;
		/** Number of add/remove operations per batch. */
		batch_size?: number;
		/** Milliseconds to pause between batches, giving the server time to process websocket events and plugin hooks. */
		batch_delay_ms?: number;
		/** User IDs for the desired channel membership. The final membership is the union of `members` and `channel_admins`. */
		members: Array<string>;
		/** User IDs that should have the channel admin role. Users listed here are automatically included in the desired membership (they do not need to also appear in `members`). When null or omitted, existing admin roles are preserved for members who remain in the channel. When present (including empty… */
		channel_admins?: Array<string> | null;
	};
	'channels.update': {
		/** Channel GUID */
		channel_id: string;
		/** The channel's id, not updatable */
		id: string;
		/** The unique handle for the channel, will be present in the channel URL */
		name?: string;
		/** The non-unique UI name for the channel */
		display_name?: string;
		/** A short description of the purpose of the channel */
		purpose?: string;
		/** Markdown-formatted text to display in the header of the channel */
		header?: string;
		/** When true, only members of the linked groups can join the channel. Changing it requires `manage_channel_roles`, and it can only be set to true when at least one group is linked to the channel. */
		group_constrained?: boolean;
	};
	'channels.updateMemberAutotranslation': {
		/** Channel GUID */
		channel_id: string;
		/** User GUID */
		user_id: string;
		/** Whether to disable autotranslation for the user in this channel */
		autotranslation_disabled: boolean;
	};
	'channels.updateMemberSchemeRoles': {
		/** Channel GUID */
		channel_id: string;
		/** User GUID */
		user_id: string;
		scheme_admin: boolean;
		scheme_user: boolean;
	};
	'channels.updateNotifyProps': {
		/** Channel GUID */
		channel_id: string;
		/** User GUID */
		user_id: string;
		/** Set to "true" to enable email notifications, "false" to disable, or "default" to use the global user notification setting. */
		email?: string;
		/** Set to "all" to receive push notifications for all activity, "mention" for mentions and direct messages only, "none" to disable, or "default" to use the global user notification setting. */
		push?: string;
		/** Set to "all" to receive desktop notifications for all activity, "mention" for mentions and direct messages only, "none" to disable, or "default" to use the global user notification setting. */
		desktop?: string;
		/** Set to "all" to mark the channel unread for any new message, "mention" to mark unread for new mentions only. Defaults to "all". */
		mark_unread?: string;
	};
	'channels.updatePrivacy': {
		/** Channel GUID */
		channel_id: string;
		/** Channel privacy setting: 'O' for a public channel, 'P' for a private channel */
		privacy: string;
		/** Channel attribute values to set with the new privacy (minimum server version 12.2). Each `field_id` must be a channel attribute: a field in the `access_control` property group with `object_type` `channel` and `target_type` `system`. A required attribute the caller can set needs a value, either… */
		property_values?: Array<{
			/** The ID of the channel attribute field */
			field_id: string;
			/** The value to set: an option ID for a select or ranked attribute, an array of option IDs for a multiselect or hierarchical attribute, or a string for a text attribute. */
			value: MattermostJsonValue;
		}>;
	};
	'channels.updateRoles': {
		/** Channel GUID */
		channel_id: string;
		/** User GUID */
		user_id: string;
		roles: string;
	};
	'channels.updateScheme': {
		/** Channel GUID */
		channel_id: string;
		/** The ID of the scheme. */
		scheme_id: string;
	};
	'channels.updateSidebarCategoriesForTeamForUser': {
		/** Team GUID */
		team_id: string;
		/** User GUID */
		user_id: string;
		data: Array<MattermostSidebarCategoryInput>;
	};
	'channels.updateSidebarCategoryForTeamForUser': {
		/** Team GUID */
		team_id: string;
		/** User GUID */
		user_id: string;
		/** Category GUID */
		category_id: string;
		id?: string;
		display_name?: string;
		type?: 'channels' | 'custom' | 'direct_messages' | 'favorites';
	};
	'channels.updateSidebarCategoryOrderForTeamForUser': {
		/** Team GUID */
		team_id: string;
		/** User GUID */
		user_id: string;
		data: Array<string>;
	};
	'channels.viewChannel': {
		/** User ID to perform the view action for */
		user_id: string;
		/** The channel ID that is being viewed. Use a blank string to indicate that all channels have lost focus. */
		channel_id: string;
		/** The channel ID of the previous channel, used when switching channels. Providing this ID will cause push notifications to clear on the channel being switched to. */
		prev_channel_id?: string;
	};
	'contentFlagging.generateCFPostExposureReport': {
		/** The ID of the flagged post to generate the exposure report for */
		post_id: string;
	};
	'contentFlagging.generateCFPostReport': {
		/** The ID of the flagged post to generate the report for */
		post_id: string;
		/** Optional comment from the reviewer to be included in the generated report. */
		comment?: string;
	};
	'contentFlagging.getCFConfig': Record<string, never>;
	'contentFlagging.getCFFields': Record<string, never>;
	'contentFlagging.getCFFlagConfig': Record<string, never>;
	'contentFlagging.getCFPost': {
		/** The ID of the post to retrieve */
		post_id: string;
	};
	'contentFlagging.getCFPostFieldValues': {
		/** The ID of the post to retrieve property field values for */
		post_id: string;
	};
	'contentFlagging.getCFTeamStatus': {
		/** The ID of the team to retrieve the content flagging status for */
		team_id: string;
	};
	'contentFlagging.keepCFPost': {
		/** The ID of the post to be kept */
		post_id: string;
	};
	'contentFlagging.postCFPostFlag': {
		/** The ID of the post to be flagged */
		post_id: string;
		/** The reason for flagging the post. This must be one of the configured reasons available for selection. */
		reason?: string;
		/** Comment from the user flagging the post. */
		comment?: string;
	};
	'contentFlagging.postCFPostReviewer': {
		/** The ID of the post to assign a content reviewer to */
		post_id: string;
		/** The ID of the user to be assigned as the content reviewer for the post */
		content_reviewer_id: string;
	};
	'contentFlagging.removeCFPost': {
		/** The ID of the post to be removed */
		post_id: string;
	};
	'contentFlagging.searchCFTeamReviewers': {
		/** The ID of the team to search for content reviewers for */
		team_id: string;
		/** The search term to filter content reviewers by */
		term: string;
	};
	'contentFlagging.updateCFConfig': {
		/** Flag to enable or disable content flagging feature */
		EnableContentFlagging?: boolean;
	};
	'emoji.autocompleteEmoji': {
		/** The emoji name to search. */
		name: string;
	};
	'emoji.create': {
		/** A file to be uploaded */
		image: FileInput;
		/** A JSON object containing a `name` field with the name of the emoji and a `creator_id` field with the id of the authenticated user. */
		emoji: string;
	};
	'emoji.delete': {
		/** Emoji GUID */
		emoji_id: string;
	};
	'emoji.downloadImage': {
		/** Emoji GUID */
		emoji_id: string;
	};
	'emoji.get': {
		/** Emoji GUID */
		emoji_id: string;
	};
	'emoji.getByName': {
		/** Emoji name */
		emoji_name: string;
	};
	'emoji.getEmojisByNames': {
		data: Array<string>;
	};
	'emoji.list': {
		/** The page to select. */
		page?: number;
		per_page?: number;
		/** Either blank for no sorting or "name" to sort by emoji names. Minimum server version for sorting is 4.7. */
		sort?: string;
	};
	'emoji.searchEmoji': {
		/** The term to match against the emoji name. */
		term: string;
		/** Set to only search for names starting with the search term. */
		prefix_only?: string;
	};
	'files.download': {
		/** The ID of the file to get */
		file_id: string;
	};
	'files.downloadPreview': {
		/** The ID of the file to get */
		file_id: string;
	};
	'files.downloadThumbnail': {
		/** The ID of the file to get */
		file_id: string;
	};
	'files.getMetadata': {
		/** The ID of the file info to get */
		file_id: string;
	};
	'files.search': {
		/** The search terms as entered by the user. To search for files from a user include `from:someusername`, using a user's username. To search in a specific channel include `in:somechannel`, using the channel name (not the display name). To search for specific extensions include `ext:extension`. */
		terms: string;
		/** Set to true if an Or search should be performed vs an And search. */
		is_or_search: boolean;
		/** Offset from UTC of user timezone for date searches. */
		time_zone_offset?: number;
		/** Set to true if deleted channels should be included in the search. (archived channels) */
		include_deleted_channels?: boolean;
		/** The page to select. (Only works with Elasticsearch) */
		page?: number;
		/** The number of posts per page. (Only works with Elasticsearch) */
		per_page?: number;
	};
	'files.searchForTeam': {
		/** Team GUID */
		team_id: string;
		/** The search terms as inputed by the user. To search for files from a user include `from:someusername`, using a user's username. To search in a specific channel include `in:somechannel`, using the channel name (not the display name). To search for specific extensions include `ext:extension`. */
		terms: string;
		/** Set to true if an Or search should be performed vs an And search. */
		is_or_search: boolean;
		/** Offset from UTC of user timezone for date searches. */
		time_zone_offset?: number;
		/** Set to true if deleted channels should be included in the search. (archived channels) */
		include_deleted_channels?: boolean;
		/** The page to select. (Only works with Elasticsearch) */
		page?: number;
		/** The number of posts per page. (Only works with Elasticsearch) */
		per_page?: number;
	};
	'files.upload': {
		/** A file to be uploaded */
		files?: FileInput;
		/** The ID of the channel that this file will be uploaded to */
		channel_id?: string;
		/** A unique identifier for the file that will be returned in the response */
		client_ids?: string;
	};
	'groups.addGroupMembers': {
		/** The ID of the group. */
		group_id: string;
		user_ids?: Array<string>;
	};
	'groups.create': {
		/** The unique group name used for at-mentioning. */
		name: string;
		/** The display name of the group which can include spaces. */
		display_name: string;
		/** Must be `custom` */
		source: string;
		/** Must be true */
		allow_reference: boolean;
		/** The user ids of the group members to add. */
		user_ids: Array<string>;
	};
	'groups.delete': {
		/** The ID of the group. */
		group_id: string;
	};
	'groups.deleteMembers': {
		/** The ID of the group to delete. */
		group_id: string;
		user_ids?: Array<string>;
	};
	'groups.get': {
		/** Group GUID */
		group_id: string;
	};
	'groups.getByNames': {
		data: Array<string>;
	};
	'groups.getByUserId': {
		/** User GUID */
		user_id: string;
	};
	'groups.getStats': {
		/** Group GUID */
		group_id: string;
	};
	'groups.getSyncableForChannelId': {
		/** Group GUID */
		group_id: string;
		/** Channel GUID. */
		channel_id: string;
	};
	'groups.getSyncableForTeamId': {
		/** Group GUID */
		group_id: string;
		/** Team GUID. */
		team_id: string;
	};
	'groups.getSyncablesChannels': {
		/** Group GUID */
		group_id: string;
	};
	'groups.getSyncablesTeams': {
		/** Group GUID */
		group_id: string;
	};
	'groups.linkGroupSyncableForChannel': {
		/** Group GUID */
		group_id: string;
		/** Channel GUID. */
		channel_id: string;
	};
	'groups.linkGroupSyncableForTeam': {
		/** Group GUID */
		group_id: string;
		/** Team GUID. */
		team_id: string;
	};
	'groups.list': {
		/** The page to select. */
		page?: number;
		per_page?: number;
		/** String to pattern match the `name` and `display_name` field. Will return all groups whose `name` and `display_name` field match any of the text. */
		q?: string;
		/** Boolean which adds the `member_count` attribute to each group JSON object */
		include_member_count?: boolean;
		/** Team GUID which is used to return all the groups not associated to this team */
		not_associated_to_team?: string;
		/** Group GUID which is used to return all the groups not associated to this channel */
		not_associated_to_channel?: string;
		/** Only return groups that have been modified since the given Unix timestamp (in milliseconds). All modified groups, including deleted and created groups, will be returned. __Minimum server version__: 5.24 */
		since?: number;
		/** Boolean which filters the group entries with the `allow_reference` attribute set. */
		filter_allow_reference?: boolean;
	};
	'groups.listAssociatedToChannelsByTeam': {
		/** Team GUID */
		team_id: string;
		/** The page to select. */
		page?: number;
		per_page?: number;
		/** Boolean which filters in the group entries with the `allow_reference` attribute set. */
		filter_allow_reference?: boolean;
		/** Boolean to determine whether the pagination should be applied or not */
		paginate?: boolean;
	};
	'groups.listByChannel': {
		/** Channel GUID */
		channel_id: string;
		/** The page to select. */
		page?: number;
		per_page?: number;
		/** Boolean which filters the group entries with the `allow_reference` attribute set. */
		filter_allow_reference?: boolean;
	};
	'groups.listByTeam': {
		/** Team GUID */
		team_id: string;
		/** The page to select. */
		page?: number;
		per_page?: number;
		/** Boolean which filters in the group entries with the `allow_reference` attribute set. */
		filter_allow_reference?: boolean;
		/** Boolean which adds a `member_count` field to each group object. */
		include_member_count?: boolean;
		/** Boolean which adds timezone information for group members. */
		include_timezones?: boolean;
		/** Boolean which adds total count of groups in the response. */
		include_total_count?: boolean;
		/** Boolean which includes archived groups in the response. */
		include_archived?: boolean;
		/** Boolean which filters out archived groups from the response. */
		filter_archived?: boolean;
		/** Boolean which filters groups based on parent team permissions. */
		filter_parent_team_permitted?: boolean;
		/** User ID to filter groups that have this member. */
		filter_has_member?: string;
		/** Boolean which adds member IDs to the group objects. */
		include_member_ids?: boolean;
		/** Boolean which includes groups from syncable sources. */
		only_syncable_sources?: boolean;
	};
	'groups.listUsers': {
		/** Group GUID */
		group_id: string;
		/** The page to select. */
		page?: number;
		per_page?: number;
	};
	'groups.patch': {
		/** Group GUID */
		group_id: string;
		name?: string;
		display_name?: string;
		description?: string;
	};
	'groups.patchSyncableForChannel': {
		/** Group GUID */
		group_id: string;
		/** Channel GUID. */
		channel_id: string;
		auto_add?: boolean;
	};
	'groups.patchSyncableForTeam': {
		/** Group GUID */
		group_id: string;
		/** Team GUID. */
		team_id: string;
		auto_add?: boolean;
	};
	'groups.restoreGroup': {
		/** Group GUID */
		group_id: string;
	};
	'groups.unlinkGroupSyncableForChannel': {
		/** Group GUID */
		group_id: string;
		/** Channel GUID. */
		channel_id: string;
	};
	'groups.unlinkGroupSyncableForTeam': {
		/** Group GUID */
		group_id: string;
		/** Team GUID. */
		team_id: string;
	};
	'groups.unlinkLdapGroup': {
		/** Group GUID */
		remote_id: string;
	};
	'outgoingWebhooks.delete': {
		/** Outgoing webhook GUID */
		hook_id: string;
	};
	'outgoingWebhooks.get': {
		/** Outgoing webhook GUID */
		hook_id: string;
	};
	'outgoingWebhooks.list': {
		/** The page to select. */
		page?: number;
		per_page?: number;
		/** The ID of the team to get hooks for. */
		team_id?: string;
		/** The ID of the channel to get hooks for. */
		channel_id?: string;
	};
	'outgoingWebhooks.update': {
		/** outgoing Webhook GUID */
		hook_id: string;
		/** Outgoing webhook GUID */
		id: string;
		/** The ID of a public channel or private group that receives the webhook payloads. */
		channel_id: string;
		/** The display name for this incoming webhook */
		display_name: string;
		/** The description for this incoming webhook */
		description: string;
	};
	'posts.burnPost': {
		/** The identifier of the post to burn */
		post_id: string;
	};
	'posts.create': {
		/** Whether to set the user status as online or not. */
		set_online?: boolean;
		/** When `true`, the post is delivered silently: visible in the channel and broadcast over WebSocket, but produces no desktop/push/email notifications, no unread or mention count increments, and no "New Messages" line. Only bot accounts, OAuth apps, incoming webhooks, and plugins may set this;… */
		silent?: boolean;
		/** The channel ID to post in */
		channel_id: string;
		/** The message contents, can be formatted with Markdown */
		message: string;
		/** The post ID to comment on */
		root_id?: string;
		/** A list of file IDs to associate with the post. Note that posts are limited to 5 files maximum. Please use additional posts for more files. */
		file_ids?: Array<string>;
		/** A general JSON property bag to attach to the post */
		props?: Record<string, MattermostJsonValue>;
		/** A JSON object to add post metadata, e.g the post's priority */
		metadata?: {
			/** An object containing the post's priority properties */
			priority?: {
				/** The priority label of the post, could empty, important, or urgent */
				priority?: string;
				/** Set to true to request for acknowledgements */
				requested_ack?: boolean;
			};
			/** Values for the post's attributes, defined as post attribute fields in the `access_control` property group. Each entry is validated against the applicable fields for the post's channel; an error does not name which attribute failed validation. */
			property_values?: Array<{
				/** The ID of the attribute field this value is for */
				field_id: string;
				/** The value to set for the attribute, whose shape depends on the field's type */
				value: MattermostJsonValue;
			}>;
		};
	};
	'posts.createEphemeral': {
		/** The target user id for the ephemeral post */
		user_id: string;
		/** Post object to create */
		post: {
			/** The channel ID to post in */
			channel_id: string;
			/** The message contents, can be formatted with Markdown */
			message: string;
		};
	};
	'posts.delete': {
		/** ID of the post to delete */
		post_id: string;
	};
	'posts.deleteAcknowledgementForPost': {
		/** User GUID */
		user_id: string;
		/** Post GUID */
		post_id: string;
	};
	'posts.doPostAction': {
		/** Post GUID */
		post_id: string;
		/** Action GUID */
		action_id: string;
	};
	'posts.get': {
		/** ID of the post to get */
		post_id: string;
		/** Defines if result should include deleted posts, must have 'manage_system' (admin) permission. */
		include_deleted?: boolean;
		/** The name of a single property group whose values should be hydrated onto each post's metadata. Post attributes live in the `access_control` group. Only **PSAv2** groups are accepted; passing a legacy v1 group, or an unrecognized name, returns 404. There is no support for requesting more than one… */
		propertyGroup?: string;
	};
	'posts.getAroundLastUnread': {
		/** ID of the user */
		user_id: string;
		/** The channel ID to get the posts for */
		channel_id: string;
		/** Number of posts before the oldest unread posts. Maximum is 200 posts if limit is set greater than that. */
		limit_before?: number;
		/** Number of posts after and including the oldest unread post. Maximum is 200 posts if limit is set greater than that. */
		limit_after?: number;
		/** Whether to skip fetching threads or not */
		skipFetchThreads?: boolean;
		/** Whether the client uses CRT or not */
		collapsedThreads?: boolean;
		/** Whether to return the associated users as part of the response or not */
		collapsedThreadsExtended?: boolean;
		/** The name of a single property group whose values should be hydrated onto each post's metadata. Post attributes live in the `access_control` group. Only **PSAv2** groups are accepted; passing a legacy v1 group, or an unrecognized name, returns 404. There is no support for requesting more than one… */
		propertyGroup?: string;
	};
	'posts.getEditHistoryForPost': {
		/** Post ID */
		post_id: string;
	};
	'posts.getFileInfosForPost': {
		/** ID of the post */
		post_id: string;
		/** Defines if result should include deleted posts, must have 'manage_system' (admin) permission. */
		include_deleted?: boolean;
	};
	'posts.getInfo': {
		/** Post ID */
		post_id: string;
	};
	'posts.getPostsByIds': {
		data: Array<string>;
	};
	'posts.getThread': {
		/** ID of a post in the thread */
		post_id: string;
		/** The number of posts per page */
		perPage?: number;
		/** The post_id to return the next page of posts from */
		fromPost?: string;
		/** The create_at timestamp to return the next page of posts from */
		fromCreateAt?: number;
		/** The update_at timestamp to return the next page of posts from. You cannot set this with fromCreateAt, and with updatesOnly you cannot use direction=up. */
		fromUpdateAt?: number;
		/** The direction to return the posts. Either up or down. */
		direction?: string;
		/** Whether to skip fetching threads or not */
		skipFetchThreads?: boolean;
		/** Whether the client uses CRT or not */
		collapsedThreads?: boolean;
		/** Whether to return the associated users as part of the response or not */
		collapsedThreadsExtended?: boolean;
		/** This flag is used to make the API work with the updateAt value. If you set this flag, you must set a value for fromUpdateAt. With direction=down, replies deleted since fromUpdateAt are included, with `delete_at` set, an empty message and an empty metadata object. A deleted root post still… */
		updatesOnly?: boolean;
		/** The name of a single property group whose values should be hydrated onto each post's metadata. Post attributes live in the `access_control` group. Only **PSAv2** groups are accepted; passing a legacy v1 group, or an unrecognized name, returns 404. There is no support for requesting more than one… */
		propertyGroup?: string;
	};
	'posts.listFlaggedPostsForUser': {
		/** ID of the user */
		user_id: string;
		/** Team ID */
		team_id?: string;
		/** Channel ID */
		channel_id?: string;
		/** The page to select */
		page?: number;
		per_page?: number;
	};
	'posts.listInChannel': {
		/** The channel ID to get the posts for */
		channel_id: string;
		/** The page to select */
		page?: number;
		per_page?: number;
		/** Provide a non-zero value in Unix time milliseconds to select posts modified after that time */
		since?: number;
		/** A post id to select the posts that came before this one */
		before?: string;
		/** A post id to select the posts that came after this one */
		after?: string;
		/** Whether to include deleted posts or not. Must have system admin permissions. */
		include_deleted?: boolean;
		/** Filter posts by type. */
		type?: string;
		/** Whether to skip fetching threads or not. */
		skipFetchThreads?: boolean;
		/** Whether the client uses CRT or not. */
		collapsedThreads?: boolean;
		/** Whether to return the associated users as part of the response or not. */
		collapsedThreadsExtended?: boolean;
		/** The name of a single property group whose values should be hydrated onto each post's metadata. Post attributes live in the `access_control` group. Only **PSAv2** groups are accepted; passing a legacy v1 group, or an unrecognized name, returns 404. There is no support for requesting more than one… */
		propertyGroup?: string;
	};
	'posts.patch': {
		/** Post GUID */
		post_id: string;
		/** Set to `true` to pin the post to the channel it is in */
		is_pinned?: boolean;
		/** The message text of the post */
		message?: string;
		/** The list of files attached to this post */
		file_ids?: Array<string>;
		/** Set to `true` if the post has reactions to it */
		has_reactions?: boolean;
		/** A general JSON property bag to attach to the post */
		props?: string;
	};
	'posts.pinPost': {
		/** Post GUID */
		post_id: string;
	};
	'posts.restorePostVersion': {
		/** The identifier of the post to restore */
		post_id: string;
		/** The identifier of the past version of post to restore to */
		restore_version_id: string;
	};
	'posts.revealPost': {
		/** The identifier of the post to reveal */
		post_id: string;
	};
	'posts.rewriteMessage': {
		/** The ID of the AI agent to use for rewriting */
		agent_id: string;
		/** The message text to rewrite */
		message: string;
		/** The rewrite action to perform */
		action:
			| 'custom'
			| 'shorten'
			| 'elaborate'
			| 'improve_writing'
			| 'fix_spelling'
			| 'simplify'
			| 'summarize';
		/** Custom prompt for rewriting. Required when action is "custom", optional otherwise. */
		custom_prompt?: string;
	};
	'posts.saveAcknowledgementForPost': {
		/** User GUID */
		user_id: string;
		/** Post GUID */
		post_id: string;
	};
	'posts.search': {
		/** Team GUID */
		team_id: string;
		/** The search terms as inputed by the user. To search for posts from a user include `from:someusername`, using a user's username. To search in a specific channel include `in:somechannel`, using the channel name (not the display name). */
		terms: string;
		/** Set to true if an Or search should be performed vs an And search. */
		is_or_search: boolean;
		/** Offset from UTC of user timezone for date searches. */
		time_zone_offset?: number;
		/** Set to true if deleted channels should be included in the search. (archived channels) */
		include_deleted_channels?: boolean;
		/** The page to select. (Only works with Elasticsearch) */
		page?: number;
		/** The number of posts per page. (Only works with Elasticsearch) */
		per_page?: number;
	};
	'posts.searchPostsInAllTeams': {
		terms: string;
		is_or_search?: boolean;
		time_zone_offset?: number;
		include_deleted_channels?: boolean;
		page?: number;
		per_page?: number;
	};
	'posts.setPostReminder': {
		/** User GUID */
		user_id: string;
		/** Post GUID */
		post_id: string;
		/** Target time for the reminder */
		target_time: number;
	};
	'posts.setPostUnread': {
		/** User GUID */
		user_id: string;
		/** Post GUID */
		post_id: string;
	};
	'posts.unpinPost': {
		/** Post GUID */
		post_id: string;
	};
	'posts.update': {
		/** ID of the post to update */
		post_id: string;
		/** ID of the post to update */
		id: string;
		/** Set to `true` to pin the post to the channel it is in */
		is_pinned?: boolean;
		/** The message text of the post */
		message?: string;
		/** Set to `true` if the post has reactions to it */
		has_reactions?: boolean;
		/** A general JSON property bag to attach to the post */
		props?: string;
	};
	'preferences.delete': {
		/** User GUID */
		user_id: string;
		data: Array<MattermostPreferenceInput>;
	};
	'preferences.get': {
		/** User GUID */
		user_id: string;
	};
	'preferences.getByCategoryByName': {
		/** User GUID */
		user_id: string;
		/** The category of a group of preferences */
		category: string;
		/** The name of the preference */
		preference_name: string;
	};
	'preferences.listByCategory': {
		/** User GUID */
		user_id: string;
		/** The category of a group of preferences */
		category: string;
	};
	'preferences.update': {
		/** User GUID */
		user_id: string;
		data: Array<MattermostPreferenceInput>;
	};
	'properties.createPropertyField': {
		/** The name of the property group */
		group_name: string;
		/** The type of object this property field applies to */
		object_type: string;
		/** The name of the property field */
		name: string;
		/** The type of property field. `rank` is a select whose options are ordered by the `rank` each option carries. `graph` is a hierarchical multiselect: its options can sit below other options. */
		type:
			| 'text'
			| 'select'
			| 'multiselect'
			| 'date'
			| 'user'
			| 'multiuser'
			| 'rank'
			| 'graph'
			| 'number'
			| 'checkbox';
		/** Additional attributes for the property field */
		attrs?: Record<string, MattermostJsonValue>;
		/** The scope level of the property */
		target_type: string;
		/** The ID of the target */
		target_id?: string;
		/** Permission level for editing (and deleting) the field definition. `creator` grants the user recorded in the field's `created_by`, in addition to everyone `admin` grants. It is only valid on fields whose object type is `post` or `channel`; any other object type is rejected with 400. Only system… */
		permission_field?: 'none' | 'sysadmin' | 'member' | 'admin' | 'creator';
		/** Permission level for setting values on objects. `creator` grants the creator of the object the value is attached to — the post's author for `post` fields, the channel's creator for `channel` fields — in addition to everyone `admin` grants. It is only valid on fields whose object type is `post`… */
		permission_values?: 'none' | 'sysadmin' | 'member' | 'admin' | 'creator';
		/** Permission level for managing options on select/multiselect fields. `creator` grants the user recorded in the field's `created_by`, in addition to everyone `admin` grants. It is only valid on fields whose object type is `post` or `channel`; any other object type is rejected with 400. Only system… */
		permission_options?: 'none' | 'sysadmin' | 'member' | 'admin' | 'creator';
		/** The ID of a template field to link to. The source must be a template field in the same group, must not itself be linked, and must not be deleted. When set, the created field inherits the source's type, options, and security attributes; the `type` field in the request body is ignored. Can only be… */
		linked_field_id?: string;
	};
	'properties.createPropertyFieldOptions': {
		/** The name of the property group */
		group_name: string;
		/** The object type of the property field */
		object_type: string;
		/** Property field ID */
		field_id: string;
		data: Array<MattermostPropertyFieldOptionInput>;
	};
	'properties.deletePropertyField': {
		/** The name of the property group */
		group_name: string;
		/** The type of object this property field applies to */
		object_type: string;
		/** Property field ID */
		field_id: string;
	};
	'properties.deletePropertyFieldOptions': {
		/** The name of the property group */
		group_name: string;
		/** The object type of the property field */
		object_type: string;
		/** Property field ID */
		field_id: string;
		data: Array<string>;
	};
	'properties.getChannelAttributeComplianceSummary': {
		/** The name of the property group. Only `access_control` is supported. */
		group_name: string;
		/** The type of object the property field applies to. Only `channel` is supported. */
		object_type: string;
		/** Property field ID */
		field_id: string;
	};
	'properties.getChannelAttributeComplianceSummaryForNewField': {
		/** The name of the property group. Only `access_control` is supported. */
		group_name: string;
		/** The type of object the property field applies to. Only `channel` is supported. */
		object_type: string;
	};
	'properties.getPropertyFieldOptions': {
		/** The name of the property group */
		group_name: string;
		/** The object type of the property field */
		object_type: string;
		/** Property field ID */
		field_id: string;
		/** The `next_cursor_id` from the previous page. Send it together with `cursor_create_at`, or send neither. */
		cursor_id?: string;
		/** The `next_cursor_create_at` from the previous page. Send it together with `cursor_id`, or send neither. */
		cursor_create_at?: number;
		per_page?: number;
	};
	'properties.getPropertyFieldOptionsInUse': {
		/** The name of the property group */
		group_name: string;
		/** The object type of the property field */
		object_type: string;
		/** Property field ID */
		field_id: string;
		data: Array<string>;
	};
	'properties.getPropertyFieldValueCount': {
		/** The name of the property group */
		group_name: string;
		/** The object type of the property field. `template` is rejected. `system` is allowed for system fields. */
		object_type: string;
		/** Property field ID */
		field_id: string;
	};
	'properties.getPropertyFields': {
		/** The name of the property group */
		group_name: string;
		/** The type of object to retrieve property fields for */
		object_type: string;
		/** Hierarchical scope. When set, the response includes system-level rows, team-level rows for the channel's team, and channel-level rows for this channel. Mutually exclusive with `target_type` and `target_id`. Requires `read_channel` on the channel. */
		channel_id?: string;
		/** Hierarchical scope. When set without `channel_id`, the response includes system-level and team-level rows for this team. When `channel_id` is also set, this value is ignored — the channel's team is resolved server-side and used instead. Mutually exclusive with `target_type` and `target_id`.… */
		team_id?: string;
		/** Single-target scope. One of `system`, `team`, or `channel`. Required in single-target mode. Mutually exclusive with `channel_id` and `team_id`. */
		target_type?: 'system' | 'team' | 'channel';
		/** Single-target scope. Required when `target_type` is `channel` or `team`. Mutually exclusive with `channel_id` and `team_id`. */
		target_id?: string;
		/** Unix timestamp in milliseconds. When greater than 0, returns fields with `update_at` greater than or equal to this value, including tombstones. */
		since?: number;
		/** The ID of the last property field from the previous page, for cursor-based pagination. */
		cursor_id?: string;
		/** The `create_at` timestamp of the last property field from the previous page. Required alongside `cursor_id` when `since` is absent. Mutually exclusive with `cursor_update_at`. */
		cursor_create_at?: number;
		/** The `update_at` timestamp of the last property field from the previous page. Required alongside `cursor_id` when `since` is present. Mutually exclusive with `cursor_create_at`. */
		cursor_update_at?: number;
		per_page?: number;
	};
	'properties.getPropertyValues': {
		/** The name of the property group */
		group_name: string;
		/** The type of object */
		object_type: string;
		/** The ID of the target object */
		target_id: string;
		/** Unix timestamp in milliseconds. When greater than 0, returns values with `update_at` greater than or equal to this value, including tombstones. */
		since?: number;
		/** The ID of the last property value from the previous page, for cursor-based pagination. */
		cursor_id?: string;
		/** The `create_at` timestamp of the last property value from the previous page. Required alongside `cursor_id` when `since` is absent. Mutually exclusive with `cursor_update_at`. */
		cursor_create_at?: number;
		/** The `update_at` timestamp of the last property value from the previous page. Required alongside `cursor_id` when `since` is present. Mutually exclusive with `cursor_create_at`. */
		cursor_update_at?: number;
		per_page?: number;
	};
	'properties.getSystemPropertyValues': {
		/** The name of the property group */
		group_name: string;
		/** Unix timestamp in milliseconds. When greater than 0, returns values with `update_at` greater than or equal to this value, including tombstones. */
		since?: number;
		/** The ID of the last property value from the previous page, for cursor-based pagination. */
		cursor_id?: string;
		/** The `create_at` timestamp of the last property value from the previous page. Required alongside `cursor_id` when `since` is absent. Mutually exclusive with `cursor_update_at`. */
		cursor_create_at?: number;
		/** The `update_at` timestamp of the last property value from the previous page. Required alongside `cursor_id` when `since` is present. Mutually exclusive with `cursor_create_at`. */
		cursor_update_at?: number;
		per_page?: number;
	};
	'properties.listChannelsMissingAttributeValue': {
		/** The name of the property group. Only `access_control` is supported. */
		group_name: string;
		/** The type of object the property field applies to. Only `channel` is supported. */
		object_type: string;
		/** Property field ID */
		field_id: string;
		/** The page to select. */
		page?: number;
		per_page?: number;
	};
	'properties.notifyChannelAdminsOfMissingAttributeValue': {
		/** The name of the property group. Only `access_control` is supported. */
		group_name: string;
		/** The type of object the property field applies to. Only `channel` is supported. */
		object_type: string;
		/** Property field ID */
		field_id: string;
	};
	'properties.searchGlobalAttributes': {
		/** Case-insensitive substring matched against the display name and the field name. */
		term?: string;
		/** Keep only rows from this source. `plugin` matches a field created by a plugin or owned by one; `ldap`, `saml`, and `openid` match a field synced from that identity source; `managed` matches a field with no plugin, sync source, or owner. Omit for every source. */
		source?: 'managed' | 'plugin' | 'ldap' | 'saml' | 'openid';
		/** Keep only rows applying to this resource type: a template with a live linked field of that type, or an unlinked field of that type. A type this server does not offer (channel attributes need the ChannelAttributes feature flag and an Enterprise Advanced licence, post attributes the PostAttributes… */
		resource_type?: 'user' | 'channel' | 'post';
	};
	'properties.searchPropertyFields': {
		/** The name of the property group */
		group_name: string;
		/** One or more object types to include in the response. At least one value is required; unknown values return 400. */
		object_types: Array<
			'post' | 'channel' | 'user' | 'template' | 'session' | 'system'
		>;
		/** Hierarchical scope. When set, the response includes system-level rows, team-level rows for the channel's team, and channel-level rows for this channel across every requested `object_types`. Mutually exclusive with `target_type`/`target_id`. Requires `read_channel` on the channel. */
		channel_id?: string;
		/** Hierarchical scope. When set without `channel_id`, the response includes system-level and team-level rows for this team across every requested `object_types`. When `channel_id` is also set, this value is ignored — the channel's team is resolved server-side and used instead. Mutually exclusive… */
		team_id?: string;
		/** Single-target scope. Mutually exclusive with `channel_id` and `team_id`. Required if no hierarchical scope is given, except when `object_types` is exactly `["system"]` — in that case any scope or target params are ignored and the endpoint resolves to `target_type=system`. */
		target_type?: 'system' | 'team' | 'channel';
		/** Single-target scope. Required when `target_type` is `channel` or `team`. Mutually exclusive with `channel_id` and `team_id`. */
		target_id?: string;
		/** Unix timestamp in milliseconds. When greater than 0, returns fields with `update_at` greater than or equal to this value, including tombstones. */
		since?: number;
		/** The ID of the last property field from the previous page, for cursor-based pagination. */
		cursor_id?: string;
		/** The `create_at` timestamp of the last property field from the previous page. Required alongside `cursor_id` when `since` is absent. Mutually exclusive with `cursor_update_at`. */
		cursor_create_at?: number;
		/** The `update_at` timestamp of the last property field from the previous page. Required alongside `cursor_id` when `since` is present. Mutually exclusive with `cursor_create_at`. */
		cursor_update_at?: number;
		/** The number of property fields per page. */
		per_page?: number;
	};
	'properties.updatePropertyField': {
		/** The name of the property group */
		group_name: string;
		/** The type of object this property field applies to */
		object_type: string;
		/** Property field ID */
		field_id: string;
		name?: string;
		type?:
			| 'text'
			| 'select'
			| 'multiselect'
			| 'date'
			| 'user'
			| 'multiuser'
			| 'rank'
			| 'graph';
		attrs?: Record<string, MattermostJsonValue>;
		/** Set to empty string to unlink a linked field. Cannot be set to a new value on an existing field; linking is only allowed at creation time. */
		linked_field_id?: string;
	};
	'properties.updatePropertyFieldOptions': {
		/** The name of the property group */
		group_name: string;
		/** The object type of the property field */
		object_type: string;
		/** Property field ID */
		field_id: string;
		data: Array<MattermostPropertyFieldOptionInput>;
	};
	'properties.updatePropertyValues': {
		/** The name of the property group */
		group_name: string;
		/** The type of object */
		object_type: string;
		/** The ID of the target object */
		target_id: string;
		data: Array<{
			/** The ID of the property field */
			field_id: string;
			/** The value to set for this property. Can be any JSON type. For `text` fields it's a string, for `select` and `rank` fields an option ID, and for `multiselect` and `graph` fields an array of option IDs. */
			value: MattermostJsonValue;
		}>;
	};
	'properties.updateSystemPropertyValues': {
		/** The name of the property group */
		group_name: string;
		data: Array<{
			/** The ID of the property field */
			field_id: string;
			/** The value to set for this property. Can be any JSON type. For `text` fields it's a string, for `select` and `rank` fields an option ID, and for `multiselect` and `graph` fields an array of option IDs. */
			value: MattermostJsonValue;
		}>;
	};
	'reactions.delete': {
		/** ID of the user */
		user_id: string;
		/** ID of the post */
		post_id: string;
		/** emoji name */
		emoji_name: string;
	};
	'reactions.list': {
		/** ID of a post */
		post_id: string;
	};
	'reactions.saveReaction': {
		/** The ID of the user that made this reaction */
		user_id?: string;
		/** The ID of the post to which this reaction was made */
		post_id?: string;
		/** The name of the emoji that was used for this reaction */
		emoji_name?: string;
		/** The time in milliseconds this reaction was made */
		create_at?: number;
	};
	'recaps.create': {
		/** Title for the recap */
		title: string;
		/** List of channel IDs to include in the recap */
		channel_ids: Array<string>;
		/** ID of the AI agent to use for generating the recap */
		agent_id: string;
	};
	'recaps.delete': {
		/** Recap GUID */
		recap_id: string;
	};
	'recaps.get': {
		/** Recap GUID */
		recap_id: string;
	};
	'recaps.getLimitStatus': Record<string, never>;
	'recaps.listForUser': {
		/** The page to select. */
		page?: number;
		per_page?: number;
	};
	'recaps.markRecapAsRead': {
		/** Recap GUID */
		recap_id: string;
	};
	'recaps.markRecapsAsViewed': Record<string, never>;
	'recaps.regenerateRecap': {
		/** Recap GUID */
		recap_id: string;
	};
	'reports.getPostsForReporting': {
		/** The ID of the channel to retrieve posts from */
		channel_id: string;
		/** Opaque cursor string for pagination. Omit or use empty string for the first request. For subsequent requests, use the exact cursor value from the previous response's next_cursor. The cursor is base64-encoded and contains all pagination state including time, post ID, and query parameters. Do not… */
		cursor?: string;
		/** Optional start time for query range in Unix milliseconds. Only used for the first request (ignored when cursor is provided). - For "asc" (ascending): starts retrieving from this time going forward - For "desc" (descending): starts retrieving from this time going backward If omitted, defaults to… */
		start_time?: number;
		/** Which timestamp field to use for sorting and filtering. Use "create_at" to retrieve posts by creation time, or "update_at" to retrieve posts by last modification time. */
		time_field?: 'create_at' | 'update_at';
		/** Sort direction for pagination. Use "asc" to retrieve posts from oldest to newest, or "desc" to retrieve from newest to oldest. */
		sort_direction?: 'asc' | 'desc';
		/** Number of posts to return per page. Maximum 1000. */
		per_page?: number;
		/** If true, include posts that have been deleted (DeleteAt > 0). By default, only non-deleted posts are returned. */
		include_deleted?: boolean;
		/** If true, exclude all system posts. */
		exclude_system_posts?: boolean;
		/** If true, enrich posts with additional metadata including file information, reactions, custom emojis, priority, and acknowledgements. Note that this may increase response time for large result sets. */
		include_metadata?: boolean;
	};
	'reports.getUserCountForReporting': {
		/** Filter users by their role. */
		role_filter?: string;
		/** Filter users by a specified team ID. */
		team_filter?: string;
		/** If true, show only users that have no team. Will ignore provided "team_filter" if true. */
		has_no_team?: boolean;
		/** If true, show only users that are inactive. Cannot be used at the same time as "hide_inactive" */
		hide_active?: boolean;
		/** If true, show only users that are active. Cannot be used at the same time as "hide_active" */
		hide_inactive?: boolean;
		/** A filtering search term that allows filtering by Username, FirstName, LastName, Nickname or Email */
		search_term?: string;
	};
	'reports.listUsersForReporting': {
		/** The column to sort the users by. Must be one of ("CreateAt", "Username", "FirstName", "LastName", "Nickname", "Email") or the API will return an error. */
		sort_column?: string;
		/** The direction to accept paging values from. Will return values ahead of the cursor if "prev", and below the cursor if "next". Default is "next". */
		direction?: string;
		/** The sorting direction. Must be one of ("asc", "desc"). Will default to 'asc' if not specified or the input is invalid. */
		sort_direction?: string;
		/** The maximum number of users to return. */
		page_size?: number;
		/** The value of the sorted column corresponding to the cursor to read from. Should be blank for the first page asked for. */
		from_column_value?: string;
		/** The value of the user id corresponding to the cursor to read from. Should be blank for the first page asked for. */
		from_id?: string;
		/** The date range of the post statistics to display. Must be one of ("last30days", "previousmonth", "last6months", "alltime"). Will default to 'alltime' if the input is not valid. */
		date_range?: string;
		/** Filter users by their role. */
		role_filter?: string;
		/** Filter users by a specified team ID. */
		team_filter?: string;
		/** If true, show only users that have no team. Will ignore provided "team_filter" if true. */
		has_no_team?: boolean;
		/** If true, show only users that are inactive. Cannot be used at the same time as "hide_inactive" */
		hide_active?: boolean;
		/** If true, show only users that are active. Cannot be used at the same time as "hide_active" */
		hide_inactive?: boolean;
		/** A filtering search term that allows filtering by Username, FirstName, LastName, Nickname or Email */
		search_term?: string;
	};
	'reports.startBatchUsersExport': {
		/** The date range of the post statistics to display. Must be one of ("last30days", "previousmonth", "last6months", "alltime"). Will default to 'alltime' if the input is not valid. */
		date_range?: string;
	};
	'roles.get': {
		/** Role GUID */
		role_id: string;
	};
	'roles.getByName': {
		/** Role Name */
		role_name: string;
	};
	'roles.list': Record<string, never>;
	'roles.listByNames': {
		data: Array<string>;
	};
	'roles.patch': {
		/** Role GUID */
		role_id: string;
		/** The permissions the role should grant. */
		permissions?: Array<string>;
	};
	'scheduledPost.create': {
		/** UNIX timestamp in milliseconds of the time when the scheduled post should be sent */
		scheduled_at: number;
		/** The channel ID to post in */
		channel_id: string;
		/** The message contents, can be formatted with Markdown */
		message: string;
		/** The post ID to comment on */
		root_id?: string;
		/** A list of file IDs to associate with the post. Note that posts are limited to 5 files maximum. Please use additional posts for more files. */
		file_ids?: Array<MattermostJsonValue>;
		/** A general JSON property bag to attach to the post */
		props?: Record<string, MattermostJsonValue>;
		/** Set to `weekly` for a recurring weekly schedule, or omit for a one-time schedule */
		repeat_type?: string;
		/** IANA timezone for weekly recurrence; required when `repeat_type` is `weekly` */
		repeat_timezone?: string;
	};
	'scheduledPost.delete': {
		/** ID of the scheduled post to delete */
		scheduled_post_id: string;
	};
	'scheduledPost.getUserScheduledPosts': {
		team_id: string;
		/** Whether to include scheduled posts from DMs an GMs or not. Default is false */
		includeDirectChannels?: boolean;
	};
	'scheduledPost.update': {
		/** ID of the scheduled post to update */
		scheduled_post_id: string;
		/** ID of the scheduled post to update */
		id: string;
		/** The channel ID to post in */
		channel_id: string;
		/** The current user ID */
		user_id: string;
		/** UNIX timestamp in milliseconds of the time when the scheduled post should be sent */
		scheduled_at: number;
		/** The message contents, can be formatted with Markdown */
		message: string;
		/** Set to `weekly` for a recurring weekly schedule, or empty for a one-time schedule */
		repeat_type?: string;
		/** IANA timezone for weekly recurrence; required when `repeat_type` is `weekly` */
		repeat_timezone?: string;
	};
	'scheduledRecaps.create': {
		data:
			| {
					/** Title for the scheduled recap */
					title: string;
					/** Bitmask for days of the week the recap should run. Sun=1, Mon=2, Tue=4, Wed=8, Thu=16, Fri=32, Sat=64. For example, weekdays = 62, every day = 127. */
					days_of_week: number;
					/** Time of day in HH:MM format (e.g., "09:00") */
					time_of_day: string;
					/** IANA timezone (e.g., "America/New_York") */
					timezone: string;
					/** The lookback period for the recap content */
					time_period: 'last_24h' | 'last_week' | 'since_last_read';
					channel_mode: 'specific';
					channel_ids: Array<string>;
					/** Custom AI instructions for the recap */
					custom_instructions?: string;
					/** ID of the AI agent to use for generating the recap */
					agent_id: string;
					/** Whether the recap runs on a recurring schedule or just once */
					is_recurring?: boolean;
			  }
			| {
					/** Title for the scheduled recap */
					title: string;
					/** Bitmask for days of the week the recap should run. Sun=1, Mon=2, Tue=4, Wed=8, Thu=16, Fri=32, Sat=64. For example, weekdays = 62, every day = 127. */
					days_of_week: number;
					/** Time of day in HH:MM format (e.g., "09:00") */
					time_of_day: string;
					/** IANA timezone (e.g., "America/New_York") */
					timezone: string;
					/** The lookback period for the recap content */
					time_period: 'last_24h' | 'last_week' | 'since_last_read';
					channel_mode: 'all_unreads';
					/** List of channel IDs to include (required when channel_mode is "specific") */
					channel_ids?: Array<string>;
					/** Custom AI instructions for the recap */
					custom_instructions?: string;
					/** ID of the AI agent to use for generating the recap */
					agent_id: string;
					/** Whether the recap runs on a recurring schedule or just once */
					is_recurring?: boolean;
			  };
	};
	'scheduledRecaps.delete': {
		/** Scheduled Recap GUID */
		scheduled_recap_id: string;
	};
	'scheduledRecaps.get': {
		/** Scheduled Recap GUID */
		scheduled_recap_id: string;
	};
	'scheduledRecaps.list': {
		/** The page to select. */
		page?: number;
		per_page?: number;
	};
	'scheduledRecaps.pauseScheduledRecap': {
		/** Scheduled Recap GUID */
		scheduled_recap_id: string;
	};
	'scheduledRecaps.resumeScheduledRecap': {
		/** Scheduled Recap GUID */
		scheduled_recap_id: string;
	};
	'scheduledRecaps.update': {
		/** Scheduled Recap GUID */
		scheduled_recap_id: string;
		data:
			| {
					/** Title for the scheduled recap */
					title?: string;
					/** Bitmask for days of the week the recap should run. Sun=1, Mon=2, Tue=4, Wed=8, Thu=16, Fri=32, Sat=64. */
					days_of_week?: number;
					/** Time of day in HH:MM format (e.g., "09:00") */
					time_of_day?: string;
					/** IANA timezone (e.g., "America/New_York") */
					timezone?: string;
					/** The lookback period for the recap content */
					time_period?: 'last_24h' | 'last_week' | 'since_last_read';
					channel_mode: 'specific';
					channel_ids: Array<string>;
					/** Custom AI instructions for the recap */
					custom_instructions?: string;
					/** ID of the AI agent to use for generating the recap */
					agent_id?: string;
					/** Whether the recap runs on a recurring schedule or just once */
					is_recurring?: boolean;
					/** Whether the scheduled recap is active */
					enabled?: boolean;
			  }
			| {
					/** Title for the scheduled recap */
					title?: string;
					/** Bitmask for days of the week the recap should run. Sun=1, Mon=2, Tue=4, Wed=8, Thu=16, Fri=32, Sat=64. */
					days_of_week?: number;
					/** Time of day in HH:MM format (e.g., "09:00") */
					time_of_day?: string;
					/** IANA timezone (e.g., "America/New_York") */
					timezone?: string;
					/** The lookback period for the recap content */
					time_period?: 'last_24h' | 'last_week' | 'since_last_read';
					channel_mode: 'all_unreads';
					/** List of channel IDs to include (required when channel_mode is "specific") */
					channel_ids?: Array<string>;
					/** Custom AI instructions for the recap */
					custom_instructions?: string;
					/** ID of the AI agent to use for generating the recap */
					agent_id?: string;
					/** Whether the recap runs on a recurring schedule or just once */
					is_recurring?: boolean;
					/** Whether the scheduled recap is active */
					enabled?: boolean;
			  };
	};
	'status.getUserStatus': {
		/** User ID */
		user_id: string;
	};
	'status.getUsersStatusesByIds': {
		data: Array<string>;
	};
	'status.postUserRecentCustomStatusDelete': {
		/** User ID */
		user_id: string;
		/** Any emoji */
		emoji: string;
		/** Any custom status text */
		text: string;
		/** Duration of custom status, can be `thirty_minutes`, `one_hour`, `four_hours`, `today`, `this_week` or `date_and_time` */
		duration: string;
		/** The time at which custom status should be expired. It should be in ISO format. */
		expires_at: string;
	};
	'status.removeRecentCustomStatus': {
		/** User ID */
		user_id: string;
		/** Any emoji */
		emoji: string;
		/** Any custom status text */
		text: string;
		/** Duration of custom status, can be `thirty_minutes`, `one_hour`, `four_hours`, `today`, `this_week` or `date_and_time` */
		duration: string;
		/** The time at which custom status should be expired. It should be in ISO format. */
		expires_at: string;
	};
	'status.unsetUserCustomStatus': {
		/** User ID */
		user_id: string;
	};
	'status.updateUserCustomStatus': {
		/** User ID */
		user_id: string;
		/** Any emoji */
		emoji: string;
		/** Any custom status text */
		text: string;
		/** Duration of custom status, can be `thirty_minutes`, `one_hour`, `four_hours`, `today`, `this_week` or `date_and_time` */
		duration?: string;
		/** The time at which custom status should be expired. It should be in ISO format. */
		expires_at?: string;
	};
	'status.updateUserStatus': {
		/** User ID */
		user_id: string;
		/** User status, can be `online`, `away`, `offline` and `dnd` */
		status: string;
		/** Time in epoch seconds at which a dnd status would be unset. */
		dnd_end_time?: number;
	};
	'system.getAnalyticsOld': {
		/** Possible values are "standard", "bot_post_counts_day", "post_counts_day", "user_counts_with_posts_day" or "extra_counts" */
		name?: string;
		/** The team ID to filter the data by */
		team_id?: string;
	};
	'system.getPing': {
		/** Check the status of the database and file storage as well. When true, adds `database_status` and `filestore_status` to the response. If authenticated with `manage_system` permission, also adds `root_status`. */
		get_server_status?: boolean;
		/** Check whether this device id can receive push notifications */
		device_id?: string;
		/** Returns 200 status code even if the server status is unhealthy. */
		use_rest_semantics?: boolean;
	};
	'system.listSupportedTimezone': Record<string, never>;
	'teams.addMember': {
		/** Team GUID */
		team_id: string;
		user_id?: string;
	};
	'teams.addTeamMemberFromInvite': {
		/** Token id from the invitation */
		token: string;
	};
	'teams.addTeamMembers': {
		/** Team GUID */
		team_id: string;
		/** Instead of aborting the operation if a user cannot be added, return an arrray that will contain both the success and added members and the ones with error, in form of `[{"member": {...}, "user_id", "...", "error": {...}}]` */
		graceful?: boolean;
		data: Array<MattermostTeamMemberInput>;
	};
	'teams.create': {
		/** Unique handler for a team, will be present in the team URL */
		name: string;
		/** Non-unique UI name for the team */
		display_name: string;
		/** `'O'` for open, `'I'` for invite only */
		type: string;
	};
	'teams.deleteMember': {
		/** Team GUID */
		team_id: string;
		/** User GUID */
		user_id: string;
	};
	'teams.downloadIcon': {
		/** Team GUID */
		team_id: string;
	};
	'teams.get': {
		/** Team GUID */
		team_id: string;
	};
	'teams.getAccessControlAttributes': {
		/** Team GUID */
		team_id: string;
	};
	'teams.getAccessControlPolicy': {
		/** Team GUID */
		team_id: string;
	};
	'teams.getByName': {
		/** Team Name */
		team_name: string;
	};
	'teams.getInviteInfo': {
		/** Invite id for a team */
		invite_id: string;
	};
	'teams.getMember': {
		/** Team GUID */
		team_id: string;
		/** User GUID */
		user_id: string;
	};
	'teams.getMembersByIds': {
		/** Team GUID */
		team_id: string;
		data: Array<string>;
	};
	'teams.getMembersForUser': {
		/** User GUID */
		user_id: string;
	};
	'teams.getStats': {
		/** Team GUID */
		team_id: string;
	};
	'teams.getUnread': {
		/** User GUID */
		user_id: string;
		/** Team GUID */
		team_id: string;
	};
	'teams.getUnreadForUser': {
		/** User GUID */
		user_id: string;
		/** Optional team id to be excluded from the results */
		exclude_team: string;
		/** Boolean to determine whether the collapsed threads should be included or not */
		include_collapsed_threads?: boolean;
	};
	'teams.invalidateEmailInvites': Record<string, never>;
	'teams.inviteGuestsToTeam': {
		/** Team GUID */
		team_id: string;
		/** If true, returns an array with both successful invites and errors instead of aborting on first error. */
		graceful?: boolean;
		/** If true, invites guests with magic link (passwordless) authentication. Requires guest magic link feature to be enabled. */
		guest_magic_link?: boolean;
		/** List of emails */
		emails: Array<string>;
		/** List of channel ids */
		channels: Array<string>;
		/** Message to include in the invite */
		message?: string;
	};
	'teams.inviteUsersToTeam': {
		/** Team GUID */
		team_id: string;
		/** When provided with a non-empty value, returns an array with both successful invites and errors instead of aborting on the first error. Required when using `profiles`. */
		graceful?: boolean;
		data:
			| Array<string>
			| {
					/** List of user's email */
					emails: Array<string>;
					/** List of channel IDs to invite the users to */
					channelIds?: Array<string>;
					/** Custom message included in the invitation email */
					message?: string;
					/** Profile fields to pre-set on the accounts created from these invitations. Each entry must reference an email present in `emails`. Requires a non-empty `graceful` query parameter, an Enterprise license, and locked profile fields to be enabled. __Minimum server version__: 11.11 */
					profiles?: Array<{
						email: string;
						username: string;
						first_name?: string;
						last_name?: string;
					}>;
			  };
	};
	'teams.list': {
		/** The page to select. */
		page?: number;
		per_page?: number;
		/** Appends a total count of returned teams inside the response object - ex: `{ "teams": [], "total_count" : 0 }`. */
		include_total_count?: boolean;
		/** If set to true, teams which are part of a data retention policy will be excluded. The `sysconsole_read_compliance` permission is required to use this parameter. __Minimum server version__: 5.35 */
		exclude_policy_constrained?: boolean;
	};
	'teams.listForUser': {
		/** User GUID */
		user_id: string;
	};
	'teams.listMembers': {
		/** Team GUID */
		team_id: string;
		/** The page to select. */
		page?: number;
		per_page?: number;
		/** To sort by Username, set to 'Username', otherwise sort is by 'UserID' */
		sort?: string;
		/** Excludes deleted users from the results */
		exclude_deleted_users?: boolean;
	};
	'teams.patch': {
		/** Team GUID */
		team_id: string;
		display_name?: string;
		description?: string;
		company_name?: string;
		invite_id?: string;
		allow_open_invite?: boolean;
	};
	'teams.regenerateTeamInviteId': {
		/** Team GUID */
		team_id: string;
	};
	'teams.removeTeamIcon': {
		/** Team GUID */
		team_id: string;
	};
	'teams.restoreTeam': {
		/** Team GUID */
		team_id: string;
	};
	'teams.searchTeams': {
		/** The search term to match against the name or display name of teams */
		term?: string;
		/** The page number to return, if paginated. If this parameter is not present with the `per_page` parameter then the results will be returned un-paged. */
		page?: string;
		/** The number of entries to return per page, if paginated. If this parameter is not present with the `page` parameter then the results will be returned un-paged. */
		per_page?: string;
		/** Filters results to teams where `allow_open_invite` is set to true or false, excludes group constrained channels if this filter option is passed. If this filter option is not passed then the query will remain unchanged. __Minimum server version__: 5.28 */
		allow_open_invite?: boolean;
		/** Filters results to teams where `group_constrained` is set to true or false, returns the union of results when used with `allow_open_invite` If the filter option is not passed then the query will remain unchanged. __Minimum server version__: 5.28 */
		group_constrained?: boolean;
		/** If set to true, only teams which do not have a granular retention policy assigned to them will be returned. The `sysconsole_read_compliance_data_retention` permission is required to use this parameter. __Minimum server version__: 5.35 */
		exclude_policy_constrained?: boolean;
	};
	'teams.setTeamIcon': {
		/** Team GUID */
		team_id: string;
		/** The image to be uploaded */
		image: FileInput;
	};
	'teams.softDeleteTeam': {
		/** Team GUID */
		team_id: string;
		/** Permanently delete the team, to be used for compliance reasons only. As of server version 5.0, `ServiceSettings.EnableAPITeamDeletion` must be set to `true` in the server's configuration. */
		permanent?: boolean;
	};
	'teams.teamExists': {
		/** Team Name */
		team_name: string;
	};
	'teams.teamMembersMinusGroupMembers': {
		/** Team GUID */
		team_id: string;
		/** A comma-separated list of group ids. */
		group_ids: string;
		/** The page to select. */
		page?: number;
		per_page?: number;
	};
	'teams.update': {
		/** Team GUID */
		team_id: string;
		id: string;
		display_name: string;
		description: string;
		company_name: string;
		allowed_domains: string;
		invite_id: string;
		allow_open_invite: string;
	};
	'teams.updateMemberRoles': {
		/** Team GUID */
		team_id: string;
		/** User GUID */
		user_id: string;
		roles: string;
	};
	'teams.updateMemberSchemeRoles': {
		/** Team GUID */
		team_id: string;
		/** User GUID */
		user_id: string;
		scheme_admin: boolean;
		scheme_user: boolean;
	};
	'teams.updatePrivacy': {
		/** Team GUID */
		team_id: string;
		/** Team privacy setting: 'O' for a public (open) team, 'I' for a private (invitation only) team */
		privacy: string;
	};
	'teams.updateScheme': {
		/** Team GUID */
		team_id: string;
		/** The ID of the scheme. */
		scheme_id: string;
	};
	'termsOfService.create': Record<string, never>;
	'termsOfService.get': Record<string, never>;
	'threads.getUserThread': {
		/** The ID of the user. This can also be "me" which will point to the current user. */
		user_id: string;
		/** The ID of the team in which the thread is. */
		team_id: string;
		/** The ID of the thread to follow */
		thread_id: string;
	};
	'threads.listUserThreads': {
		/** The ID of the user. This can also be "me" which will point to the current user. */
		user_id: string;
		/** The ID of the team in which the thread is. */
		team_id: string;
		/** Since filters the threads based on their LastUpdateAt timestamp. */
		since?: number;
		/** Deleted will specify that even deleted threads should be returned (For mobile sync). */
		deleted?: boolean;
		/** Extended will enrich the response with participant details. */
		extended?: boolean;
		/** Page specifies which part of the results to return, by per_page. */
		page?: number;
		per_page?: number;
		/** Setting this to true will only return the total counts. */
		totalsOnly?: boolean;
		/** Setting this to true will only return threads. */
		threadsOnly?: boolean;
	};
	'threads.setThreadUnreadByPostId': {
		/** The ID of the user. This can also be "me" which will point to the current user. */
		user_id: string;
		/** The ID of the team in which the thread is. */
		team_id: string;
		/** The ID of the thread to update */
		thread_id: string;
		/** The ID of a post belonging to the thread to mark as unread. */
		post_id: string;
	};
	'threads.startFollowingThread': {
		/** The ID of the user. This can also be "me" which will point to the current user. */
		user_id: string;
		/** The ID of the team in which the thread is. */
		team_id: string;
		/** The ID of the thread to follow */
		thread_id: string;
	};
	'threads.stopFollowingThread': {
		/** The ID of the user. This can also be "me" which will point to the current user. */
		user_id: string;
		/** The ID of the team in which the thread is. */
		team_id: string;
		/** The ID of the thread to update */
		thread_id: string;
	};
	'threads.updateReadForUser': {
		/** The ID of the user. This can also be "me" which will point to the current user. */
		user_id: string;
		/** The ID of the team in which the thread is. */
		team_id: string;
	};
	'threads.updateThreadReadForUser': {
		/** The ID of the user. This can also be "me" which will point to the current user. */
		user_id: string;
		/** The ID of the team in which the thread is. */
		team_id: string;
		/** The ID of the thread to update */
		thread_id: string;
		/** The timestamp to which the thread's "last read" state will be reset. */
		timestamp: string;
	};
	'uploads.create': {
		/** The ID of the channel to upload to. */
		channel_id: string;
		/** The name of the file to upload. */
		filename: string;
		/** The size of the file to upload in bytes. */
		file_size: number;
	};
	'uploads.get': {
		/** The ID of the upload session to get. */
		upload_id: string;
	};
	'uploads.uploadBytes': {
		/** The ID of the upload session the data belongs to. */
		upload_id: string;
		/** The file to upload. */
		file: FileInput;
	};
	'users.autocompleteUsers': {
		/** Team ID */
		team_id?: string;
		/** Channel ID */
		channel_id?: string;
		/** Username, nickname first name or last name */
		name: string;
		/** The maximum number of users to return in each subresult __Available as of server version 5.6. Defaults to `100` if not provided or on an earlier server version.__ */
		limit?: number;
	};
	'users.create': {
		/** Token id from an email invitation */
		t?: string;
		/** Token id from an invitation link */
		iid?: string;
		email: string;
		username: string;
		first_name?: string;
		last_name?: string;
		nickname?: string;
		position?: string;
		timezone?: MattermostTimezoneInput;
		/** Service-specific authentication data, such as email address. */
		auth_data?: string;
		/** The authentication service, one of "email", "gitlab", "ldap", "saml", "office365", "google", and "". */
		auth_service?: string;
		/** The password used for email authentication. */
		password?: string;
		locale?: string;
		props?: Record<string, MattermostJsonValue>;
		notify_props?: MattermostUserNotifyPropsInput;
	};
	'users.delete': {
		/** User GUID */
		user_id: string;
	};
	'users.deleteDraft': {
		/** User ID */
		user_id: string;
		/** Channel ID */
		channel_id: string;
	};
	'users.deleteDraftForThread': {
		/** User ID */
		user_id: string;
		/** Channel ID */
		channel_id: string;
		/** Root post ID of the thread */
		thread_id: string;
	};
	'users.demoteUserToGuest': {
		/** User GUID */
		user_id: string;
	};
	'users.downloadDefaultImage': {
		/** User GUID */
		user_id: string;
	};
	'users.downloadProfileImage': {
		/** User GUID */
		user_id: string;
		/** Not used by the server. Clients can pass in the last picture update time of the user to potentially take advantage of caching */
		_?: number;
	};
	'users.get': {
		/** User GUID. This can also be "me" which will point to the current user. */
		user_id: string;
	};
	'users.getAudits': {
		/** User GUID */
		user_id: string;
	};
	'users.getByAuthData': {
		/** The user's AuthData as stored in `Users.AuthData`. Must be URL-encoded; in particular, Base64 `+` characters must be sent as `%2B` so they are not decoded as spaces. */
		value: string;
	};
	'users.getByEmail': {
		/** User Email */
		email: string;
	};
	'users.getByGroupChannelIds': {
		data: Array<string>;
	};
	'users.getByUsername': {
		/** Username */
		username: string;
	};
	'users.getByUsernames': {
		data: Array<string>;
	};
	'users.getDrafts': {
		/** User ID */
		user_id: string;
		/** Team ID */
		team_id: string;
	};
	'users.getKnownUsers': Record<string, never>;
	'users.getServerLimits': Record<string, never>;
	'users.getTermsOfService': {
		/** User GUID */
		user_id: string;
	};
	'users.getTotalUsersStats': Record<string, never>;
	'users.getTotalUsersStatsFiltered': {
		/** The ID of the team to get user stats for. */
		in_team?: string;
		/** The ID of the channel to get user stats for. */
		in_channel?: string;
		/** If deleted accounts should be included in the count. */
		include_deleted?: boolean;
		/** If bot accounts should be included in the count. */
		include_bots?: boolean;
		/** Comma separated string used to filter users based on any of the specified system roles Example: `?roles=system_admin,system_user` will include users that are either system admins or system users */
		roles?: string;
		/** Comma separated string used to filter users based on any of the specified channel roles, can only be used in conjunction with `in_channel` Example: `?in_channel=4eb6axxw7fg3je5iyasnfudc5y&channel_roles=channel_user` will include users that are only channel users and not admins or guests */
		channel_roles?: string;
		/** Comma separated string used to filter users based on any of the specified team roles, can only be used in conjunction with `in_team` Example: `?in_team=4eb6axxw7fg3je5iyasnfudc5y&team_roles=team_user` will include users that are only team users and not admins or guests */
		team_roles?: string;
	};
	'users.getUploadsForUser': {
		/** The ID of the user. This can also be "me" which will point to the current user. */
		user_id: string;
	};
	'users.list': {
		/** The page to select. */
		page?: number;
		per_page?: number;
		/** The ID of the team to get users for. */
		in_team?: string;
		/** The ID of the team to exclude users for. Must not be used with "in_team" query parameter. */
		not_in_team?: string;
		/** The ID of the channel to get users for. */
		in_channel?: string;
		/** The ID of the channel to exclude users for. Must be used with "in_channel" query parameter. */
		not_in_channel?: string;
		/** The ID of the group to get users for. Must have `manage_system` permission. */
		in_group?: string;
		/** When used with `not_in_channel` or `not_in_team`, returns only the users that are allowed to join the channel or team based on its group constrains. */
		group_constrained?: boolean;
		/** When used with `not_in_channel`, restricts the result to users whose attributes satisfy the channel's Attribute-Based Access Control (ABAC) membership policy. On private channels with an ABAC policy this filter is always applied regardless of this parameter (hard gate). On public channels with… */
		abac_match_only?: boolean;
		/** Whether or not to list users that are not on any team. This option takes precendence over `in_team`, `in_channel`, and `not_in_channel`. */
		without_team?: boolean;
		/** Whether or not to list only users that are active. This option cannot be used along with the `inactive` option. */
		active?: boolean;
		/** Whether or not to list only users that are deactivated. This option cannot be used along with the `active` option. */
		inactive?: boolean;
		/** Returns users that have this role. */
		role?: string;
		/** Sort is only available in conjunction with certain options below. The paging parameter is also always available. ##### `in_team` Can be "", "last_activity_at" or "create_at". When left blank, sorting is done by username. Note that when "last_activity_at" is specified, an additional… */
		sort?: string;
		/** Comma separated string used to filter users based on any of the specified system roles Example: `?roles=system_admin,system_user` will return users that are either system admins or system users __Minimum server version__: 5.26 */
		roles?: string;
		/** Comma separated string used to filter users based on any of the specified channel roles, can only be used in conjunction with `in_channel` Example: `?in_channel=4eb6axxw7fg3je5iyasnfudc5y&channel_roles=channel_user` will return users that are only channel users and not admins or guests __Minimum… */
		channel_roles?: string;
		/** Comma separated string used to filter users based on any of the specified team roles, can only be used in conjunction with `in_team` Example: `?in_team=4eb6axxw7fg3je5iyasnfudc5y&team_roles=team_user` will return users that are only team users and not admins or guests __Minimum server version__:… */
		team_roles?: string;
	};
	'users.listByIds': {
		/** Only return users that have been modified since the given Unix timestamp (in milliseconds). __Minimum server version__: 5.14 */
		since?: number;
		data: Array<string>;
	};
	'users.listChannelMembersWithTeamDataForUser': {
		/** The ID of the user. This can also be "me" which will point to the current user. */
		user_id: string;
		/** Page specifies which part of the results to return, by perPage. */
		page?: number;
		per_page?: number;
	};
	'users.listWithInvalidEmails': {
		/** The page to select. */
		page?: number;
		per_page?: number;
	};
	'users.notifyAdmin': {
		trial_notification?: boolean;
		required_plan?: string;
		required_feature?: string;
	};
	'users.patch': {
		/** User GUID */
		user_id: string;
		email?: string;
		username?: string;
		first_name?: string;
		last_name?: string;
		nickname?: string;
		locale?: string;
		position?: string;
		timezone?: MattermostTimezoneInput;
		props?: Record<string, MattermostJsonValue>;
		notify_props?: MattermostUserNotifyPropsInput;
	};
	'users.permanentDeleteAllUsers': Record<string, never>;
	'users.promoteGuestToUser': {
		/** User GUID */
		user_id: string;
	};
	'users.publishUserTyping': {
		/** User GUID */
		user_id: string;
		/** The id of the channel to which to direct the typing event. */
		channel_id: string;
		/** The optional id of the root post of the thread to which the user is replying. If unset, the typing event is directed at the entire channel. */
		parent_id?: string;
	};
	'users.registerTermsOfServiceAction': {
		/** User GUID */
		user_id: string;
		/** terms of service ID on which the user is acting on */
		serviceTermsId: string;
		/** true or false, indicates whether the user accepted or rejected the terms of service. */
		accepted: string;
	};
	'users.search': {
		/** The term to match against username, full name, nickname and email */
		term: string;
		/** If provided, only search users on this team */
		team_id?: string;
		/** If provided, only search users not on this team */
		not_in_team_id?: string;
		/** If provided, only search users in this channel */
		in_channel_id?: string;
		/** If provided, only search users not in this channel. Must specifiy `team_id` when using this option */
		not_in_channel_id?: string;
		/** If provided, only search users in this group. Must have `manage_system` permission. */
		in_group_id?: string;
		/** When used with `not_in_channel_id` or `not_in_team_id`, returns only the users that are allowed to join the channel or team based on its group constrains. */
		group_constrained?: boolean;
		/** When `true`, include deactivated users in the results */
		allow_inactive?: boolean;
		/** Set this to `true` if you would like to search for users that are not on a team. This option takes precendence over `team_id`, `in_channel_id`, and `not_in_channel_id`. */
		without_team?: boolean;
		/** The maximum number of users to return in the results __Available as of server version 5.6. Defaults to `100` if not provided or on an earlier server version.__ */
		limit?: number;
	};
	'users.setDefaultProfileImage': {
		/** User GUID */
		user_id: string;
	};
	'users.setProfileImage': {
		/** User GUID */
		user_id: string;
		/** The image to be uploaded */
		image: FileInput;
	};
	'users.triggerNotifyAdminPosts': {
		trial_notification?: boolean;
		required_plan?: string;
		required_feature?: string;
	};
	'users.update': {
		/** User GUID */
		user_id: string;
		id: string;
		email: string;
		username: string;
		first_name?: string;
		last_name?: string;
		nickname?: string;
		locale?: string;
		position?: string;
		timezone?: MattermostTimezoneInput;
		props?: Record<string, MattermostJsonValue>;
		notify_props?: MattermostUserNotifyPropsInput;
	};
	'users.updateActive': {
		/** User GUID */
		user_id: string;
		active: boolean;
	};
	'users.updateAuth': {
		/** User GUID */
		user_id: string;
		/** Service-specific authentication data. Required and must be non-empty for external authentication services. Omit this field when `auth_service` is `email`. */
		auth_data?: string;
		/** The authentication service such as "email", "gitlab", or "ldap". Use "email" with omitted `auth_data` to clear external authentication. */
		auth_service: string;
	};
	'users.updateRoles': {
		/** User GUID */
		user_id: string;
		roles: string;
	};
	'users.upsertDraft': {
		channel_id: string;
		root_id?: string;
		/** Draft message. Set to an empty string to delete the draft. */
		message: string;
		type?: string;
		props?: Record<string, MattermostJsonValue>;
		file_ids?: Array<string>;
		priority?: MattermostPostPriorityInput;
	};
};

export type MattermostOperationOutputs = {
	'bookmarks.createChannelBookmark':
		| MattermostChannelBookmarkWithFileInfo
		| { ok: true; status: number; body?: unknown };
	'bookmarks.deleteChannelBookmark':
		| MattermostChannelBookmarkWithFileInfo
		| { ok: true; status: number; body?: unknown };
	'bookmarks.listChannelBookmarksForChannel':
		| Array<MattermostChannelBookmarkWithFileInfo>
		| { ok: true; status: number; body?: unknown };
	'bookmarks.updateChannelBookmark':
		| MattermostUpdateChannelBookmarkResponse
		| { ok: true; status: number; body?: unknown };
	'bookmarks.updateChannelBookmarkSortOrder':
		| Array<MattermostChannelBookmarkWithFileInfo>
		| { ok: true; status: number; body?: unknown };
	'bots.assignBot':
		| MattermostBot
		| { ok: true; status: number; body?: unknown };
	'bots.convertBotToUser':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'bots.create': MattermostBot | { ok: true; status: number; body?: unknown };
	'bots.disableBot':
		| MattermostBot
		| { ok: true; status: number; body?: unknown };
	'bots.enableBot':
		| MattermostBot
		| { ok: true; status: number; body?: unknown };
	'bots.get': MattermostBot | { ok: true; status: number; body?: unknown };
	'bots.list':
		| Array<MattermostBot>
		| { ok: true; status: number; body?: unknown };
	'bots.patch': MattermostBot | { ok: true; status: number; body?: unknown };
	'channels.addMember':
		| MattermostChannelMember
		| { ok: true; status: number; body?: unknown };
	'channels.autocompleteChannelsForTeam':
		| Array<MattermostChannel>
		| { ok: true; status: number; body?: unknown };
	'channels.autocompleteChannelsForTeamForSearch':
		| Array<MattermostChannel>
		| { ok: true; status: number; body?: unknown };
	'channels.channelMembersMinusGroupMembers': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'channels.convertGroupMessageToChannel':
		| MattermostChannel
		| { ok: true; status: number; body?: unknown };
	'channels.create':
		| MattermostChannel
		| { ok: true; status: number; body?: unknown };
	'channels.createDirectChannel':
		| MattermostChannel
		| { ok: true; status: number; body?: unknown };
	'channels.createGroupChannel':
		| MattermostChannel
		| { ok: true; status: number; body?: unknown };
	'channels.createSidebarCategoryForTeamForUser':
		| MattermostSidebarCategory
		| { ok: true; status: number; body?: unknown };
	'channels.delete':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'channels.get':
		| MattermostChannel
		| { ok: true; status: number; body?: unknown };
	'channels.getByName':
		| MattermostChannel
		| { ok: true; status: number; body?: unknown };
	'channels.getByNameForTeamName':
		| MattermostChannel
		| { ok: true; status: number; body?: unknown };
	'channels.getForUser':
		| Array<MattermostChannel>
		| { ok: true; status: number; body?: unknown };
	'channels.getGroupMessageMembersCommonTeams':
		| Array<MattermostTeam>
		| { ok: true; status: number; body?: unknown };
	'channels.getManagedCategories':
		| Record<string, string>
		| { ok: true; status: number; body?: unknown };
	'channels.getMember':
		| MattermostChannelMember
		| { ok: true; status: number; body?: unknown };
	'channels.getMemberCount':
		| Record<string, number>
		| { ok: true; status: number; body?: unknown };
	'channels.getMemberCountsByGroup': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'channels.getMembersByIds':
		| Array<MattermostChannelMember>
		| { ok: true; status: number; body?: unknown };
	'channels.getMembersForUser':
		| Array<MattermostChannelMember>
		| { ok: true; status: number; body?: unknown };
	'channels.getMembersTimezones':
		| Array<string>
		| { ok: true; status: number; body?: unknown };
	'channels.getModerations':
		| Array<MattermostChannelModeration>
		| { ok: true; status: number; body?: unknown };
	'channels.getPinnedPosts':
		| MattermostPostList
		| { ok: true; status: number; body?: unknown };
	'channels.getRecommendedChannelsForTeam':
		| Array<MattermostChannel>
		| { ok: true; status: number; body?: unknown };
	'channels.getSidebarCategoriesForTeamForUser':
		| Array<MattermostOrderedSidebarCategories>
		| { ok: true; status: number; body?: unknown };
	'channels.getSidebarCategoryForTeamForUser':
		| MattermostSidebarCategory
		| { ok: true; status: number; body?: unknown };
	'channels.getSidebarCategoryOrderForTeamForUser':
		| Array<string>
		| { ok: true; status: number; body?: unknown };
	'channels.getStats':
		| MattermostChannelStats
		| { ok: true; status: number; body?: unknown };
	'channels.getUnread':
		| MattermostChannelUnread
		| { ok: true; status: number; body?: unknown };
	'channels.list':
		| MattermostChannelListWithTeamData
		| { ok: true; status: number; body?: unknown };
	'channels.listDeletedChannelsForTeam':
		| Array<MattermostChannel>
		| { ok: true; status: number; body?: unknown };
	'channels.listForUser':
		| Array<MattermostChannel>
		| { ok: true; status: number; body?: unknown };
	'channels.listMembers':
		| Array<MattermostChannelMember>
		| { ok: true; status: number; body?: unknown };
	'channels.listPrivateChannelsForTeam':
		| Array<MattermostChannel>
		| { ok: true; status: number; body?: unknown };
	'channels.listPublic':
		| Array<MattermostChannel>
		| { ok: true; status: number; body?: unknown };
	'channels.listPublicChannelsByIdsForTeam':
		| Array<MattermostChannel>
		| { ok: true; status: number; body?: unknown };
	'channels.markAllDirectMessagesRead':
		| {
				/** Value should be "OK" if successful */
				status?: string | null;
				/** A JSON object mapping channel IDs to the last viewed times */
				last_viewed_at_times?: Record<string, number> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'channels.markAllTeamChannelsRead':
		| {
				/** Value should be "OK" if successful */
				status?: string | null;
				/** A JSON object mapping channel IDs to the last viewed times */
				last_viewed_at_times?: Record<string, number> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'channels.markChannelsReadForUser':
		| {
				status?: string | null;
				last_viewed_at_times?: Record<string, MattermostJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'channels.moveChannel':
		| MattermostChannel
		| { ok: true; status: number; body?: unknown };
	'channels.patch':
		| MattermostChannel
		| { ok: true; status: number; body?: unknown };
	'channels.patchModerations':
		| Array<MattermostChannelModeration>
		| { ok: true; status: number; body?: unknown };
	'channels.removeSidebarCategoryForTeamForUser':
		| MattermostSidebarCategory
		| { ok: true; status: number; body?: unknown };
	'channels.removeUserFromChannel':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'channels.restoreChannel':
		| MattermostChannel
		| { ok: true; status: number; body?: unknown };
	'channels.searchAllChannels':
		| {
				/** The channels that matched the query. */
				channels?: Array<MattermostChannel> | null;
				/** The total number of results, regardless of page and per_page requested. */
				total_count?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'channels.searchChannels':
		| Array<MattermostChannel>
		| { ok: true; status: number; body?: unknown };
	'channels.searchGroupChannels':
		| Array<MattermostChannel>
		| { ok: true; status: number; body?: unknown };
	'channels.setChannelMembers': FileOutput;
	'channels.update':
		| MattermostChannel
		| { ok: true; status: number; body?: unknown };
	'channels.updateMemberAutotranslation':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'channels.updateMemberSchemeRoles':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'channels.updateNotifyProps':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'channels.updatePrivacy':
		| MattermostChannel
		| { ok: true; status: number; body?: unknown };
	'channels.updateRoles':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'channels.updateScheme':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'channels.updateSidebarCategoriesForTeamForUser':
		| MattermostSidebarCategory
		| { ok: true; status: number; body?: unknown };
	'channels.updateSidebarCategoryForTeamForUser':
		| MattermostSidebarCategory
		| { ok: true; status: number; body?: unknown };
	'channels.updateSidebarCategoryOrderForTeamForUser':
		| Array<string>
		| { ok: true; status: number; body?: unknown };
	'channels.viewChannel':
		| {
				/** Value should be "OK" if successful */
				status?: string | null;
				/** A JSON object mapping channel IDs to the channel view times */
				last_viewed_at_times?: Record<string, MattermostJsonValue> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contentFlagging.generateCFPostExposureReport': FileOutput;
	'contentFlagging.generateCFPostReport': FileOutput;
	'contentFlagging.getCFConfig':
		| MattermostContentFlaggingConfig
		| { ok: true; status: number; body?: unknown };
	'contentFlagging.getCFFields':
		| Record<string, MattermostPropertyField>
		| { ok: true; status: number; body?: unknown };
	'contentFlagging.getCFFlagConfig':
		| {
				/** List of reasons for flagging content */
				reasons?: Array<string> | null;
				/** Indicates if a comment from the reporter is required when flagging content */
				reporter_comment_required?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contentFlagging.getCFPost':
		| MattermostPost
		| { ok: true; status: number; body?: unknown };
	'contentFlagging.getCFPostFieldValues':
		| Array<MattermostPropertyValue>
		| { ok: true; status: number; body?: unknown };
	'contentFlagging.getCFTeamStatus':
		| {
				/** Indicates if content flagging is enabled for the team */
				enabled?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'contentFlagging.keepCFPost':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'contentFlagging.postCFPostFlag':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'contentFlagging.postCFPostReviewer':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'contentFlagging.removeCFPost':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'contentFlagging.searchCFTeamReviewers':
		| Array<MattermostUser>
		| { ok: true; status: number; body?: unknown };
	'contentFlagging.updateCFConfig': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'emoji.autocompleteEmoji':
		| MattermostEmoji
		| { ok: true; status: number; body?: unknown };
	'emoji.create':
		| MattermostEmoji
		| { ok: true; status: number; body?: unknown };
	'emoji.delete':
		| MattermostEmoji
		| { ok: true; status: number; body?: unknown };
	'emoji.downloadImage': FileOutput;
	'emoji.get': MattermostEmoji | { ok: true; status: number; body?: unknown };
	'emoji.getByName':
		| MattermostEmoji
		| { ok: true; status: number; body?: unknown };
	'emoji.getEmojisByNames':
		| Array<MattermostUser>
		| { ok: true; status: number; body?: unknown };
	'emoji.list': MattermostEmoji | { ok: true; status: number; body?: unknown };
	'emoji.searchEmoji':
		| Array<MattermostEmoji>
		| { ok: true; status: number; body?: unknown };
	'files.download': FileOutput;
	'files.downloadPreview': FileOutput;
	'files.downloadThumbnail': FileOutput;
	'files.getMetadata':
		| MattermostFileInfo
		| { ok: true; status: number; body?: unknown };
	'files.search':
		| MattermostFileInfoList
		| { ok: true; status: number; body?: unknown };
	'files.searchForTeam':
		| MattermostFileInfoList
		| { ok: true; status: number; body?: unknown };
	'files.upload':
		| {
				/** A list of file metadata that has been stored in the database */
				file_infos?: Array<MattermostFileInfo> | null;
				/** A list of the client_ids that were provided in the request */
				client_ids?: Array<string> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.addGroupMembers':
		| Array<MattermostGroupMember>
		| { ok: true; status: number; body?: unknown };
	'groups.create': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'groups.delete':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'groups.deleteMembers':
		| Array<MattermostGroupMember>
		| { ok: true; status: number; body?: unknown };
	'groups.get': MattermostGroup | { ok: true; status: number; body?: unknown };
	'groups.getByNames':
		| Array<MattermostGroup>
		| { ok: true; status: number; body?: unknown };
	'groups.getByUserId':
		| Array<MattermostGroup>
		| { ok: true; status: number; body?: unknown };
	'groups.getStats':
		| {
				group_id?: string | null;
				total_member_count?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.getSyncableForChannelId':
		| MattermostGroupSyncableChannel
		| { ok: true; status: number; body?: unknown };
	'groups.getSyncableForTeamId':
		| MattermostGroupSyncableTeam
		| { ok: true; status: number; body?: unknown };
	'groups.getSyncablesChannels':
		| Array<MattermostGroupSyncableChannels>
		| { ok: true; status: number; body?: unknown };
	'groups.getSyncablesTeams':
		| Array<MattermostGroupSyncableTeams>
		| { ok: true; status: number; body?: unknown };
	'groups.linkGroupSyncableForChannel':
		| MattermostGroupSyncableChannel
		| { ok: true; status: number; body?: unknown };
	'groups.linkGroupSyncableForTeam':
		| MattermostGroupSyncableTeam
		| { ok: true; status: number; body?: unknown };
	'groups.list':
		| Array<MattermostGroup>
		| { ok: true; status: number; body?: unknown };
	'groups.listAssociatedToChannelsByTeam':
		| {
				groups?: MattermostGroupsAssociatedToChannels | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.listByChannel':
		| Array<MattermostGroup>
		| { ok: true; status: number; body?: unknown };
	'groups.listByTeam':
		| Array<MattermostGroup>
		| { ok: true; status: number; body?: unknown };
	'groups.listUsers':
		| {
				members?: Array<MattermostUser> | null;
				total_member_count?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'groups.patch':
		| MattermostGroup
		| { ok: true; status: number; body?: unknown };
	'groups.patchSyncableForChannel':
		| MattermostGroupSyncableChannel
		| { ok: true; status: number; body?: unknown };
	'groups.patchSyncableForTeam':
		| MattermostGroupSyncableTeam
		| { ok: true; status: number; body?: unknown };
	'groups.restoreGroup':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'groups.unlinkGroupSyncableForChannel':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'groups.unlinkGroupSyncableForTeam':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'groups.unlinkLdapGroup':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'outgoingWebhooks.delete':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'outgoingWebhooks.get':
		| MattermostOutgoingWebhook
		| { ok: true; status: number; body?: unknown };
	'outgoingWebhooks.list':
		| Array<MattermostOutgoingWebhook>
		| { ok: true; status: number; body?: unknown };
	'outgoingWebhooks.update':
		| MattermostOutgoingWebhook
		| { ok: true; status: number; body?: unknown };
	'posts.burnPost':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'posts.create': MattermostPost | { ok: true; status: number; body?: unknown };
	'posts.createEphemeral':
		| MattermostPost
		| { ok: true; status: number; body?: unknown };
	'posts.delete':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'posts.deleteAcknowledgementForPost':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'posts.doPostAction':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'posts.get': MattermostPost | { ok: true; status: number; body?: unknown };
	'posts.getAroundLastUnread':
		| MattermostPostList
		| { ok: true; status: number; body?: unknown };
	'posts.getEditHistoryForPost':
		| Array<MattermostPost>
		| { ok: true; status: number; body?: unknown };
	'posts.getFileInfosForPost':
		| Array<MattermostFileInfo>
		| { ok: true; status: number; body?: unknown };
	'posts.getInfo':
		| MattermostPostInfo
		| { ok: true; status: number; body?: unknown };
	'posts.getPostsByIds':
		| Array<MattermostPost>
		| { ok: true; status: number; body?: unknown };
	'posts.getThread':
		| MattermostPostList
		| { ok: true; status: number; body?: unknown };
	'posts.listFlaggedPostsForUser':
		| Array<MattermostPostList>
		| { ok: true; status: number; body?: unknown };
	'posts.listInChannel':
		| MattermostPostList
		| { ok: true; status: number; body?: unknown };
	'posts.patch': MattermostPost | { ok: true; status: number; body?: unknown };
	'posts.pinPost':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'posts.restorePostVersion':
		| MattermostPost
		| { ok: true; status: number; body?: unknown };
	'posts.revealPost':
		| MattermostPost
		| { ok: true; status: number; body?: unknown };
	'posts.rewriteMessage':
		| {
				/** The rewritten message text */
				rewritten_text?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'posts.saveAcknowledgementForPost':
		| MattermostPostAcknowledgement
		| { ok: true; status: number; body?: unknown };
	'posts.search':
		| MattermostPostListWithSearchMatches
		| { ok: true; status: number; body?: unknown };
	'posts.searchPostsInAllTeams':
		| MattermostPostListWithSearchMatches
		| { ok: true; status: number; body?: unknown };
	'posts.setPostReminder':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'posts.setPostUnread':
		| MattermostChannelUnreadAt
		| { ok: true; status: number; body?: unknown };
	'posts.unpinPost':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'posts.update': MattermostPost | { ok: true; status: number; body?: unknown };
	'preferences.delete':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'preferences.get':
		| Array<MattermostPreference>
		| { ok: true; status: number; body?: unknown };
	'preferences.getByCategoryByName':
		| MattermostPreference
		| { ok: true; status: number; body?: unknown };
	'preferences.listByCategory':
		| Array<MattermostPreference>
		| { ok: true; status: number; body?: unknown };
	'preferences.update':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'properties.createPropertyField':
		| MattermostPropertyField
		| { ok: true; status: number; body?: unknown };
	'properties.createPropertyFieldOptions':
		| Array<MattermostPropertyFieldOption>
		| { ok: true; status: number; body?: unknown };
	'properties.deletePropertyField':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'properties.deletePropertyFieldOptions':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'properties.getChannelAttributeComplianceSummary':
		| MattermostChannelAttributeComplianceSummary
		| { ok: true; status: number; body?: unknown };
	'properties.getChannelAttributeComplianceSummaryForNewField':
		| MattermostChannelAttributeComplianceSummary
		| { ok: true; status: number; body?: unknown };
	'properties.getPropertyFieldOptions':
		| MattermostPropertyFieldOptionPage
		| { ok: true; status: number; body?: unknown };
	'properties.getPropertyFieldOptionsInUse':
		| {
				/** The requested options that are in use */
				option_ids?: Array<string> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'properties.getPropertyFieldValueCount':
		| MattermostPropertyFieldValueCount
		| { ok: true; status: number; body?: unknown };
	'properties.getPropertyFields':
		| Array<MattermostPropertyField>
		| { ok: true; status: number; body?: unknown };
	'properties.getPropertyValues':
		| Array<MattermostPropertyValue>
		| { ok: true; status: number; body?: unknown };
	'properties.getSystemPropertyValues':
		| Array<MattermostPropertyValue>
		| { ok: true; status: number; body?: unknown };
	'properties.listChannelsMissingAttributeValue':
		| MattermostChannelsMissingAttributeValueList
		| { ok: true; status: number; body?: unknown };
	'properties.notifyChannelAdminsOfMissingAttributeValue':
		| MattermostChannelAttributeNotifyResult
		| { ok: true; status: number; body?: unknown };
	'properties.searchGlobalAttributes':
		| {
				rows?: Array<{
					field?: MattermostPropertyField | null;
					applies_to?: Array<string> | null;
					owners?: Array<{
						id?: string | null;
						type?: string | null;
						scopes?: Array<string> | null;
					}> | null;
					source_kind?: string | null;
					sync_sources?: Array<string> | null;
					/** Whether the row is the Classification Markings template. */
					is_classification?: boolean | null;
					/** A live user field sharing this row's name, ignoring case, without belonging to it. Absent when there is none. */
					name_conflict?: {
						field?: MattermostPropertyField | null;
						owner_template?: MattermostPropertyField | null;
						/** Whether the names also match in case. */
						exact?: boolean | null;
					} | null;
				}> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'properties.searchPropertyFields':
		| Array<MattermostPropertyField>
		| { ok: true; status: number; body?: unknown };
	'properties.updatePropertyField':
		| MattermostPropertyField
		| { ok: true; status: number; body?: unknown };
	'properties.updatePropertyFieldOptions':
		| Array<MattermostPropertyFieldOption>
		| { ok: true; status: number; body?: unknown };
	'properties.updatePropertyValues':
		| Array<MattermostPropertyValue>
		| { ok: true; status: number; body?: unknown };
	'properties.updateSystemPropertyValues':
		| Array<MattermostPropertyValue>
		| { ok: true; status: number; body?: unknown };
	'reactions.delete':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'reactions.list':
		| Array<MattermostReaction>
		| { ok: true; status: number; body?: unknown };
	'reactions.saveReaction':
		| MattermostReaction
		| { ok: true; status: number; body?: unknown };
	'recaps.create':
		| MattermostRecap
		| { ok: true; status: number; body?: unknown };
	'recaps.delete':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'recaps.get': MattermostRecap | { ok: true; status: number; body?: unknown };
	'recaps.getLimitStatus':
		| MattermostRecapLimitStatus
		| { ok: true; status: number; body?: unknown };
	'recaps.listForUser':
		| Array<MattermostRecap>
		| { ok: true; status: number; body?: unknown };
	'recaps.markRecapAsRead':
		| MattermostRecap
		| { ok: true; status: number; body?: unknown };
	'recaps.markRecapsAsViewed':
		| {
				/** IDs of the recaps that were updated */
				recap_ids?: Array<string> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'recaps.regenerateRecap':
		| MattermostRecap
		| { ok: true; status: number; body?: unknown };
	'reports.getPostsForReporting':
		| {
				/** Map of post IDs to post objects */
				posts?: Record<string, MattermostPost> | null;
				/** Opaque cursor for retrieving the next page. If null, there are no more pages. Pass the cursor string from this object in the next request. */
				next_cursor?: {
					/** Base64-encoded opaque cursor string containing pagination state */
					cursor?: string | null;
				} | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'reports.getUserCountForReporting':
		| number
		| { ok: true; status: number; body?: unknown };
	'reports.listUsersForReporting':
		| Array<MattermostUserReport>
		| { ok: true; status: number; body?: unknown };
	'reports.startBatchUsersExport':
		| Array<MattermostUserReport>
		| { ok: true; status: number; body?: unknown };
	'roles.get': MattermostRole | { ok: true; status: number; body?: unknown };
	'roles.getByName':
		| MattermostRole
		| { ok: true; status: number; body?: unknown };
	'roles.list':
		| Array<MattermostRole>
		| { ok: true; status: number; body?: unknown };
	'roles.listByNames':
		| Array<MattermostRole>
		| { ok: true; status: number; body?: unknown };
	'roles.patch': MattermostRole | { ok: true; status: number; body?: unknown };
	'scheduledPost.create':
		| Record<string, MattermostJsonValue>
		| { ok: true; status: number; body?: unknown };
	'scheduledPost.delete':
		| Record<string, MattermostJsonValue>
		| { ok: true; status: number; body?: unknown };
	'scheduledPost.getUserScheduledPosts':
		| Record<string, Array<MattermostScheduledPost>>
		| { ok: true; status: number; body?: unknown };
	'scheduledPost.update':
		| Record<string, MattermostJsonValue>
		| { ok: true; status: number; body?: unknown };
	'scheduledRecaps.create':
		| MattermostScheduledRecap
		| { ok: true; status: number; body?: unknown };
	'scheduledRecaps.delete':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'scheduledRecaps.get':
		| MattermostScheduledRecap
		| { ok: true; status: number; body?: unknown };
	'scheduledRecaps.list':
		| Array<MattermostScheduledRecap>
		| { ok: true; status: number; body?: unknown };
	'scheduledRecaps.pauseScheduledRecap':
		| MattermostScheduledRecap
		| { ok: true; status: number; body?: unknown };
	'scheduledRecaps.resumeScheduledRecap':
		| MattermostScheduledRecap
		| { ok: true; status: number; body?: unknown };
	'scheduledRecaps.update':
		| MattermostScheduledRecap
		| { ok: true; status: number; body?: unknown };
	'status.getUserStatus':
		| MattermostStatus
		| { ok: true; status: number; body?: unknown };
	'status.getUsersStatusesByIds':
		| Array<MattermostStatus>
		| { ok: true; status: number; body?: unknown };
	'status.postUserRecentCustomStatusDelete': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'status.removeRecentCustomStatus': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'status.unsetUserCustomStatus': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'status.updateUserCustomStatus': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'status.updateUserStatus':
		| MattermostStatus
		| { ok: true; status: number; body?: unknown };
	'system.getAnalyticsOld': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'system.getPing':
		| MattermostSystemStatusResponse
		| { ok: true; status: number; body?: unknown };
	'system.listSupportedTimezone':
		| Array<string>
		| { ok: true; status: number; body?: unknown };
	'teams.addMember':
		| MattermostTeamMember
		| { ok: true; status: number; body?: unknown };
	'teams.addTeamMemberFromInvite':
		| MattermostTeamMember
		| { ok: true; status: number; body?: unknown };
	'teams.addTeamMembers':
		| Array<MattermostTeamMember>
		| { ok: true; status: number; body?: unknown };
	'teams.create': MattermostTeam | { ok: true; status: number; body?: unknown };
	'teams.deleteMember':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'teams.downloadIcon': FileOutput;
	'teams.get': MattermostTeam | { ok: true; status: number; body?: unknown };
	'teams.getAccessControlAttributes':
		| Record<string, Array<string>>
		| { ok: true; status: number; body?: unknown };
	'teams.getAccessControlPolicy':
		| {
				policy?: MattermostAccessControlPolicy | null;
				/** Whether the team currently enforces a membership access control policy. */
				enforced?: boolean | null;
				/** The `parent` policies that the team's policy imports, with only their `id`, `name` and `rules`. Omitted when there are none. */
				parent_policies?: Array<MattermostAccessControlPolicy> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.getByName':
		| MattermostTeam
		| { ok: true; status: number; body?: unknown };
	'teams.getInviteInfo':
		| {
				id?: string | null;
				name?: string | null;
				display_name?: string | null;
				description?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.getMember':
		| MattermostTeamMember
		| { ok: true; status: number; body?: unknown };
	'teams.getMembersByIds':
		| Array<MattermostTeamMember>
		| { ok: true; status: number; body?: unknown };
	'teams.getMembersForUser':
		| Array<MattermostTeamMember>
		| { ok: true; status: number; body?: unknown };
	'teams.getStats':
		| MattermostTeamStats
		| { ok: true; status: number; body?: unknown };
	'teams.getUnread':
		| MattermostTeamUnread
		| { ok: true; status: number; body?: unknown };
	'teams.getUnreadForUser':
		| Array<MattermostTeamUnread>
		| { ok: true; status: number; body?: unknown };
	'teams.invalidateEmailInvites':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'teams.inviteGuestsToTeam':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'teams.inviteUsersToTeam':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'teams.list':
		| Array<MattermostTeam>
		| { ok: true; status: number; body?: unknown };
	'teams.listForUser':
		| Array<MattermostTeam>
		| { ok: true; status: number; body?: unknown };
	'teams.listMembers':
		| Array<MattermostTeamMember>
		| { ok: true; status: number; body?: unknown };
	'teams.patch': MattermostTeam | { ok: true; status: number; body?: unknown };
	'teams.regenerateTeamInviteId':
		| MattermostTeam
		| { ok: true; status: number; body?: unknown };
	'teams.removeTeamIcon':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'teams.restoreTeam':
		| MattermostTeam
		| { ok: true; status: number; body?: unknown };
	'teams.searchTeams':
		| {
				/** The teams that matched the query. */
				teams?: Array<MattermostTeam> | null;
				/** The total number of results, regardless of page and per_page requested. */
				total_count?: number | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'teams.setTeamIcon':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'teams.softDeleteTeam':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'teams.teamExists':
		| MattermostTeamExists
		| { ok: true; status: number; body?: unknown };
	'teams.teamMembersMinusGroupMembers': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'teams.update': MattermostTeam | { ok: true; status: number; body?: unknown };
	'teams.updateMemberRoles':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'teams.updateMemberSchemeRoles':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'teams.updatePrivacy':
		| MattermostTeam
		| { ok: true; status: number; body?: unknown };
	'teams.updateScheme':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'termsOfService.create':
		| MattermostTermsOfService
		| { ok: true; status: number; body?: unknown };
	'termsOfService.get':
		| MattermostTermsOfService
		| { ok: true; status: number; body?: unknown };
	'threads.getUserThread': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'threads.listUserThreads':
		| MattermostUserThreads
		| { ok: true; status: number; body?: unknown };
	'threads.setThreadUnreadByPostId': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'threads.startFollowingThread': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'threads.stopFollowingThread': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'threads.updateReadForUser': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'threads.updateThreadReadForUser': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'uploads.create':
		| MattermostUploadSession
		| { ok: true; status: number; body?: unknown };
	'uploads.get': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'uploads.uploadBytes':
		| (MattermostFileInfo | { ok: true; status: number; body?: unknown })
		| {
				/** Mattermost accepted the call; it answered with no body. */ success: true;
				status: number;
				body?: unknown;
		  };
	'users.autocompleteUsers':
		| MattermostUserAutocomplete
		| { ok: true; status: number; body?: unknown };
	'users.create': MattermostUser | { ok: true; status: number; body?: unknown };
	'users.delete':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'users.deleteDraft':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'users.deleteDraftForThread':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'users.demoteUserToGuest':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'users.downloadDefaultImage': FileOutput;
	'users.downloadProfileImage': FileOutput;
	'users.get': MattermostUser | { ok: true; status: number; body?: unknown };
	'users.getAudits':
		| Array<MattermostAudit>
		| { ok: true; status: number; body?: unknown };
	'users.getByAuthData':
		| MattermostUser
		| { ok: true; status: number; body?: unknown };
	'users.getByEmail':
		| MattermostUser
		| { ok: true; status: number; body?: unknown };
	'users.getByGroupChannelIds':
		| {
				'<CHANNEL_ID>'?: Array<MattermostUser> | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'users.getByUsername':
		| MattermostUser
		| { ok: true; status: number; body?: unknown };
	'users.getByUsernames':
		| Array<MattermostUser>
		| { ok: true; status: number; body?: unknown };
	'users.getDrafts':
		| Array<MattermostDraft>
		| { ok: true; status: number; body?: unknown };
	'users.getKnownUsers':
		| MattermostKnownUsers
		| { ok: true; status: number; body?: unknown };
	'users.getServerLimits':
		| Array<MattermostServerLimits>
		| { ok: true; status: number; body?: unknown };
	'users.getTermsOfService':
		| MattermostUserTermsOfService
		| { ok: true; status: number; body?: unknown };
	'users.getTotalUsersStats':
		| MattermostUsersStats
		| { ok: true; status: number; body?: unknown };
	'users.getTotalUsersStatsFiltered':
		| MattermostUsersStats
		| { ok: true; status: number; body?: unknown };
	'users.getUploadsForUser':
		| Array<MattermostUploadSession>
		| { ok: true; status: number; body?: unknown };
	'users.list':
		| Array<MattermostUser>
		| { ok: true; status: number; body?: unknown };
	'users.listByIds':
		| Array<MattermostUser>
		| { ok: true; status: number; body?: unknown };
	'users.listChannelMembersWithTeamDataForUser':
		| Array<MattermostChannelMemberWithTeamData>
		| { ok: true; status: number; body?: unknown };
	'users.listWithInvalidEmails':
		| Array<MattermostUser>
		| { ok: true; status: number; body?: unknown };
	'users.notifyAdmin':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'users.patch': MattermostUser | { ok: true; status: number; body?: unknown };
	'users.permanentDeleteAllUsers': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'users.promoteGuestToUser':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'users.publishUserTyping': {
		/** Mattermost accepted the call; it answered with no body. */
		success: true;
		status: number;
		body?: unknown;
	};
	'users.registerTermsOfServiceAction':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'users.search':
		| Array<MattermostUser>
		| { ok: true; status: number; body?: unknown };
	'users.setDefaultProfileImage':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'users.setProfileImage':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'users.triggerNotifyAdminPosts':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'users.update': MattermostUser | { ok: true; status: number; body?: unknown };
	'users.updateActive':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'users.updateAuth':
		| MattermostUserAuthData
		| { ok: true; status: number; body?: unknown };
	'users.updateRoles':
		| MattermostStatusOK
		| { ok: true; status: number; body?: unknown };
	'users.upsertDraft':
		| (MattermostDraft | null)
		| { ok: true; status: number; body?: unknown };
};
