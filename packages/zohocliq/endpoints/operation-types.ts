// Generated from ZohoCliq's OpenAPI spec (https://www.zoho.com/cliq/help/restapi/v3/openapi-all.zip,
// fetched 2026-12-08); zohocliq-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type ZohoCliqJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoCliqJsonValue[]
	| { [key: string]: ZohoCliqJsonValue | undefined };

export const ZOHOCLIQ_OPERATION_IDS = [
	'attachments.downloadFile',
	'attachments.edit',
	'attachments.get',
	'attachments.list',
	'attachments.upload',
	'autoResponses.getAutoResponsesSettings',
	'autoResponses.updateAutoResponsesSettings',
	'bots.createHandlerFor',
	'bots.createNew',
	'bots.deleteHandlerFrom',
	'bots.deleteSpecific',
	'bots.getDetailsSpecific',
	'bots.getDetailsSpecificHandler',
	'bots.list',
	'bots.listHandlerExecutions',
	'bots.listSubscribers',
	'bots.sendIncomingWebhookMessage',
	'bots.sendMessage',
	'bots.triggerCalls',
	'bots.updateExisting',
	'bots.updateHandlerFor',
	'channels.addBotTo',
	'channels.addMembers',
	'channels.bulkRemoveMembers',
	'channels.bulkUpdateMemberRoles',
	'channels.changeStatus',
	'channels.create',
	'channels.delete',
	'channels.getConfigurations',
	'channels.getMyMembership',
	'channels.getPermissions',
	'channels.getSpecific',
	'channels.join',
	'channels.leave',
	'channels.list',
	'channels.listMembers',
	'channels.removeSingleMember',
	'channels.updateConfigurations',
	'channels.updateMembershipPreference',
	'channels.updateMeta',
	'channels.updatePermissions',
	'channels.updateSingleMemberRole',
	'chats.addMembersTo',
	'chats.bulkUpdate',
	'chats.create',
	'chats.fork',
	'chats.get',
	'chats.getMembers',
	'chats.leave',
	'chats.list',
	'chats.listBySearch',
	'chats.mute',
	'chats.removeMembersFrom',
	'chats.sendTypingActivity',
	'chats.unmute',
	'chats.update',
	'commands.createHandler',
	'commands.creatingExtension',
	'commands.deleteHandler',
	'commands.deletingExtension',
	'commands.editingExtension',
	'commands.get',
	'commands.getDetailsSpecificComm',
	'commands.getList',
	'commands.listSlashHandlerExecutions',
	'commands.updateHandler',
	'customEmail.createEmailConfig',
	'customEmail.deleteEmailConfig',
	'customEmail.getEmailConfig',
	'customEmail.updateEmailConfig',
	'datastores.addFields',
	'datastores.creatingForOrg',
	'datastores.delete',
	'datastores.deleteFields',
	'datastores.deleteRecordInStorage',
	'datastores.deleteRecordsGivenIdsIn',
	'datastores.edit',
	'datastores.editFields',
	'datastores.exportRecords',
	'datastores.get',
	'datastores.getList',
	'datastores.getRecord',
	'datastores.getRecords',
	'datastores.insertRecordInStorage',
	'datastores.updateRecordInStorage',
	'datastores.updateRecordsInStorage',
	'doNotDisturb.getDndPreferences',
	'doNotDisturb.updateDndPreferences',
	'domains.createCustom',
	'domains.deleteCustom',
	'domains.getCustom',
	'domains.updateCustom',
	'extensions.addOrUpdateProper',
	'extensions.createHandler',
	'extensions.deleteHandler',
	'extensions.deleteProperty',
	'extensions.getHandler',
	'extensions.getProperties',
	'extensions.getProperty',
	'extensions.install',
	'extensions.listHandlerExecutions',
	'extensions.update',
	'extensions.updateHandler',
	'folders.createPinCategory',
	'folders.deletePinCategory',
	'folders.getPinCategories',
	'folders.pinChat',
	'folders.removeChatsAcrossCategories',
	'folders.unpinChat',
	'folders.updatePinCategory',
	'functions.createHandler',
	'functions.createNew',
	'functions.deleteHandler',
	'functions.deleteSpecific',
	'functions.getDetailsSpecificFunc',
	'functions.getHandler',
	'functions.list',
	'functions.listHandlerExecutions',
	'functions.updateExisting',
	'functions.updateHandler',
	'keyboardShortcuts.deleteKeyboardShortcuts',
	'keyboardShortcuts.fetchKeyboardShortcuts',
	'keyboardShortcuts.updateKeyboardShortcuts',
	'mentions.list',
	'messageActions.createNewMessageAction',
	'messageActions.deleteSpecificMessageActi',
	'messageActions.getDetailsSpecificMess',
	'messageActions.getMessageActionHandler',
	'messageActions.listMessageActionHandlerExecutions',
	'messageActions.listMessageActions',
	'messageActions.updateExistingMessageAct',
	'messageActions.updateMessageActionHandler',
	'messages.deleteMany',
	'messages.edit',
	'messages.forward',
	'messages.list',
	'messages.report',
	'messages.send',
	'messages.sendToChannel',
	'messages.sendToNamedChannel',
	'mobileSettings.getMobileSettings',
	'mobileSettings.updateMobileSettings',
	'pins.addPinnedMessage',
	'pins.deletePinnedMessages',
	'pins.getPinnedMessages',
	'pins.reorderPinnedMessages',
	'preferences.getUser',
	'preferences.updateUser',
	'reminders.batchEdit',
	'reminders.getInChat',
	'reminders.triggerNotification',
	'reminders.updateStatus',
	'scheduledMessages.bulkRescheduleScheduledMessages',
	'scheduledMessages.deleteScheduledMessage',
	'scheduledMessages.deleteScheduledMessagesInChat',
	'scheduledMessages.editScheduledMessage',
	'scheduledMessages.listScheduledMessages',
	'scheduledMessages.listScheduledMessagesInChat',
	'scheduledMessages.sendScheduledMessagesNow',
	'schedulers.create',
	'schedulers.delete',
	'schedulers.disable',
	'schedulers.edit',
	'schedulers.enable',
	'schedulers.get',
	'schedulers.getDetailsSpecificSche',
	'schedulers.list',
	'schedulers.listHandlerExecutions',
	'schedulers.updateHandler',
	'stars.listStarredMessages',
	'stars.starMessage',
	'stars.unstarMessage',
	'tags.follow',
	'tags.get',
	'tags.list',
	'tags.unfollow',
	'threads.addFollowersTo',
	'threads.getDetails',
	'threads.getFollowers',
	'threads.getMainMessage',
	'threads.getMembers',
	'threads.getNonFollowers',
	'threads.joinFollow',
	'threads.leave',
	'threads.leaveUnfollow',
	'threads.list',
	'threads.mute',
	'threads.removeFollowersFrom',
	'threads.sendMessageToExisting',
	'threads.unmute',
	'threads.updateState',
] as const;

export type ZohoCliqOperationId = (typeof ZOHOCLIQ_OPERATION_IDS)[number];

/** Sub-action definition for menu handlers. */
export type ZohoCliqBotsSubActionInput = {
	/** Sub-action name.<br> <b>Maximum length:</b> 15 characters. */
	name: string;
	/** Custom icon reference for the sub-action.<br> Refer to <b><a href="icons/#overview" target="_blank">icons</a></b> for supported icons that can be used to enhance the UI of the sub-action. */
	icon?: string;
};

/** Partial-update object. Only supplied keys are changed when used in a request body. */
export type ZohoCliqChannelsV3ChannelConfigurationsInput = {
	/** Controls how replies are posted in the channel.<br> <b>Allowed values</b> <ul> <li><code>normal_reply</code>: Replies are posted as normal messages.</li> <li><code>threads</code>: Replies must be posted as threaded replies.</li> <li><code>both</code>: Both normal replies and threaded replies are… */
	reply_mode?: 'normal_reply' | 'threads' | 'both';
	/** Whether join/leave info messages are posted.<br> <b>Allowed values</b> <ul> <li><code>enable</code>: Posts an info message when a user joins or leaves the channel.</li> <li><code>disable</code>: Does not post an info message when a user joins or leaves the channel.</li> </ul> */
	leave_join_info?: 'enable' | 'disable';
	/** Whether add/remove-member info messages are posted.<br> <b>Allowed values</b> <ul> <li><code>enable</code>: Posts an info message when a user is added to or removed from the channel.</li> <li><code>disable</code>: Does not post an info message when a user is added to or removed from the… */
	add_remove_info?: 'enable' | 'disable';
	/** Where meeting chat threads are posted.<br> <b>Allowed values</b> <ul> <li><code>thread</code>: A thread named after the meeting is created for the meeting conversation.</li> <li><code>channel</code>: Meeting chat messages appear directly in the channel.</li> <li><code>host_choice</code>: The… */
	meeting_chat_type?: 'thread' | 'channel' | 'host_choice';
	/** Controls the use of custom emojis and stickers in the channel. For example, <code>all_allowed</code> allows all custom emojis and stickers. */
	custom_emoji_usage?: string;
	/** Allows or restricts client users.<br> <b>Allowed values</b> <ul> <li><code>enable</code>: Allows client users in the channel.</li> <li><code>disable</code>: Restricts client users from the channel.</li> </ul> */
	allow_client_user?: 'enable' | 'disable';
	/** Auto-follow action for channel threads.<br> <b>Allowed values</b> <ul> <li><code>enable</code>: Users automatically follow the threads of the channel.</li> <li><code>disable</code>: Users do not automatically follow the threads of the channel.</li> </ul> */
	auto_follow_threads?: 'enable' | 'disable';
};

/** Role-specific permission toggles. All fields are boolean. */
export type ZohoCliqChannelsV3ChannelPermissionSetInput = {
	/** Whether the role can send messages in the channel. */
	send_message?: boolean;
	/** Whether the role can edit the channel information. */
	edit_channel_info?: boolean;
	/** Whether the role can delete the channel. */
	delete_channel?: boolean;
	/** Whether the role can archive the channel. */
	archive_channel?: boolean;
	/** Whether the role can clear all messages in the channel. */
	clear_all_messages?: boolean;
	/** Whether the role can add members to the channel. */
	add_participant?: boolean;
	/** Whether the role can remove members from the channel. */
	remove_participant?: boolean;
	/** Whether the role can mention users in the channel. */
	mention_users?: boolean;
	/** Whether the role can unarchive the channel. */
	unarchive_channel?: boolean;
	/** Whether the role can leave the channel. */
	leave_channel?: boolean;
	/** Whether the role can use special mentions such as <code>@all</code> and <code>@online</code>. */
	special_mentions?: boolean;
	/** Whether the role can edit its own messages. */
	edit_my_msg?: boolean;
	/** Whether the role can delete its own messages. */
	delete_my_msg?: boolean;
	/** Whether the role can start video conferences in the channel. */
	video_conference?: boolean;
	/** Whether the role can post sticky messages in the channel. */
	sticky_message?: boolean;
	/** Whether the role can start audio conferences in the channel. */
	audio_conference?: boolean;
	/** Whether the role can post replies in the channel. */
	post_reply?: boolean;
	/** Whether the role can delete messages posted by others. */
	delete_others_message?: boolean;
	/** Whether the role can use prime time announcements in the channel. */
	prime_time?: boolean;
	/** Whether the role can close threads in the channel. */
	close_thread?: boolean;
	/** Whether the role can manage chat apps in the channel. */
	manage_chat_apps?: boolean;
};

/** Role-based permission matrix. In a PATCH request, include only the roles you want to update. */
export type ZohoCliqChannelsV3ChannelPermissionsInput = {
	admin_permission?: ZohoCliqChannelsV3ChannelPermissionSetInput;
	moderator_permission?: ZohoCliqChannelsV3ChannelPermissionSetInput;
	member_permission?: ZohoCliqChannelsV3ChannelPermissionSetInput;
};

/** Numeric long integer identifier used to reference platform components such as Commands, Functions, Widgets, Message Actions, Schedulers, and Extensions. */
export type ZohoCliqDatastoresLongidRegexInput = string;

/** Name of an extension lifecycle handler. Accepted values include installation_handler, uninstallation_handler, and upgrade_handler. */
export type ZohoCliqExtensionsExtensionExeHandlerNamesRegexInput = string;

/** Numeric long integer identifier used to reference platform components such as Commands, Functions, Widgets, Message Actions, Schedulers, and Extensions. */
export type ZohoCliqExtensionsLongidRegexInput = string;

/** Lowercase alphanumeric string with allowed special characters (hyphens and underscores) used as extension property keys. */
export type ZohoCliqExtensionsSmallalphawithsplRegexInput = string;

/** Payload for updating an existing handler. Contains the revised Deluge source code and optional handler metadata. */
export type ZohoCliqExtensionsV3ExehandlerEditInput = string;

/** Name of a function handler. */
export type ZohoCliqFunctionsFUNCTIONHANDLERTYPERegexInput =
	| 'button_handler'
	| 'form_submit_handler'
	| 'form_change_handler'
	| 'form_dynamic_select_handler'
	| 'form_view_handler'
	| 'widget_button_handler';

/** Numeric long integer identifier used to reference platform components such as Commands, Functions, Widgets, Message Actions, Schedulers, and Extensions. */
export type ZohoCliqFunctionsLongidRegexInput = string;

export type ZohoCliqKeyboardshortcutsOsShortcutInput = {
	/** Shortcut mapping for Windows (e.g., <code>ctrl+k</code>, <code>ctrl+shift+m</code>). */
	windows?: string;
	/** Shortcut mapping for Mac (e.g., <code>cmd+k</code>, <code>cmd+shift+m</code>). */
	mac?: string;
};

/** Type of the message action handler. Message actions support only one handler type&#58; <code>execution_handler</code>, which is triggered when the action is invoked. */
export type ZohoCliqMessageactionsHANDLERTYPERegexInput = 'execution_handler';

/** Numeric long integer identifier used to reference platform components such as Commands, Functions, Widgets, Message Actions, Schedulers, and Extensions. */
export type ZohoCliqMessageactionsLongidRegexInput = string;

/** An action button rendered inside a Message Card. When clicked by a user, the button executes the specified <code>action</code>. */
export type ZohoCliqMessagecardsCardButtonInput = {
	/** Display text shown on the button.<br> <b>Maximum length</b>: 30 characters. */
	label: string;
	/** Defines the action executed when the button is clicked. The <code>type</code> field determines the action category and the expected structure of the <code>data</code> payload. */
	action: {
		/** The action type. Determines how Cliq handles the button click.<br> <b>Allowed values</b>:<br> <ul> <li><code>open.url</code>: Opens a URL in the user's default browser. Requires <code>action.data.web</code> (string).</li> <li><code>invoke.function</code>: Triggers a Cliq Function by name.… */
		type:
			| 'open.url'
			| 'invoke.function'
			| 'system.api'
			| 'invoke.bot'
			| 'preview.url';
		/** Payload passed to the action handler. The expected fields depend on <code>type</code>:<br> <ul> <li><b>open.url</b>: Requires <code>web</code> (string - the URL to open).</li> <li><b>invoke.function</b>: Requires <code>name</code> (string - Cliq Function name). Optionally accepts… */
		data: Record<string, ZohoCliqJsonValue>;
	};
};

/** Defines the interactive card to be rendered inside the message. The <code>theme</code> field selects the card type and determines which fields are required. For a quick reference of required and optional fields per theme, see the <a href="#available-themes" target="_blank"><b>Available… */
export type ZohoCliqMessagecardsCardObjectInput = {
	/** Card theme identifier. Determines the card type to render.<br> <b>Allowed values</b>:<br> <ul> <li><code>poll</code>: Renders a poll card with voting options, live vote counts, and percentages.</li> <li><code>modern-inline</code>: Renders a rich inline card with a header, optional field… */
	theme: 'poll' | 'modern-inline' | 'prompt';
	/** The card header or question text displayed at the top of the card.<br> <b>Maximum length</b>: 200 characters. */
	title: string;
	/** <i>Applicable for <code>poll</code> theme only.</i><br> List of voting options. Each option is rendered as a selectable row with a live vote count and percentage bar.<br> <b>Minimum</b>: 2 options. <b>Maximum</b>: 10 options. */
	options?: Array<{
		/** Display label for the poll option. Maximum 100 characters. */
		text: string;
	}>;
	/** <i>Applicable for <code>modern-inline</code> theme only.</i><br> URL of an image to display as a thumbnail in the card header. Must be a publicly accessible HTTPS URL. <br><b>Maximum length</b>: 1,024,000 characters. */
	thumbnail?: string;
	/** <i>Applicable for <code>modern-inline</code> theme only.</i><br> List of field sections. Each section groups related labeled key-value fields under an optional section title. */
	sections?: Array<{
		/** Optional section heading displayed above the fields. */
		title?: string;
		/** List of key-value field pairs displayed in this section. */
		fields?: Array<{
			/** Field label (key). */
			title: string;
			/** Field value. */
			value: string;
		}>;
	}>;
	/** <i>Applicable for <code>modern-inline</code> and <code>prompt</code> themes.</i><br> List of action buttons rendered inside the card. Each button executes an action when clicked by the user.<br> <b>Maximum</b>: 5 buttons. Minimum 1 required for <code>prompt</code>. */
	buttons?: Array<ZohoCliqMessagecardsCardButtonInput>;
};

/** An array of structured content blocks rendered below the card inside the message. <code>slides</code> is a top-level field in the message payload - it sits alongside <code>text</code> and <code>card</code>, and is <b>not</b> nested inside <code>card</code>. <br><br> Multiple slide blocks can be… */
export type ZohoCliqMessagecardsSlidesInput = Array<{
	/** The slide content type. Determines how the <code>data</code> payload is rendered.<br> <b>Allowed values</b>:<br> <ul> <li><code>table</code>: Renders a data table with column headers and rows.</li> <li><code>list</code>: Renders a bulleted list of items.</li> <li><code>label</code>: Renders… */
	type: 'table' | 'list' | 'label' | 'images' | 'text';
	/** Optional heading displayed above the slide content. */
	title?: string;
	/** Content payload for the slide. Structure depends on <code>type</code>:<br> <ul> <li><b>table</b>: Object with <code>headers</code> (array of strings) and <code>rows</code> (array of objects).</li> <li><b>list</b>: Array of strings.</li> <li><b>label</b>: Array of objects, each with… */
	data?: ZohoCliqJsonValue;
}>;

/** Notification settings you can update: alerts and message preview for each conversation type. Sound settings cannot be updated in this API. */
export type ZohoCliqMobilesettingsUpdateNotificationSettingsInput = {
	/** Turns alert notifications for direct messages on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Direct message notifications are turned on.</li> <li><code>disabled</code>: Direct message notifications are turned off.</li> </ul> */
	direct_message?: 'enabled' | 'disabled';
	/** Shows or hides the message preview in direct message notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The message content is shown in the notification.</li> <li><code>disabled</code>: The message content is hidden in the notification.</li> </ul> */
	direct_message_preview?: 'enabled' | 'disabled';
	/** Turns alert notifications for channel messages on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Channel notifications are turned on.</li> <li><code>disabled</code>: Channel notifications are turned off.</li> </ul> */
	channel?: 'enabled' | 'disabled';
	/** Shows or hides the message preview in channel notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The message content is shown in the notification.</li> <li><code>disabled</code>: The message content is hidden in the notification.</li> </ul> */
	channel_preview?: 'enabled' | 'disabled';
	/** Turns alert notifications for group chat messages on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Group notifications are turned on.</li> <li><code>disabled</code>: Group notifications are turned off.</li> </ul> */
	group?: 'enabled' | 'disabled';
	/** Shows or hides the message preview in group notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The message content is shown in the notification.</li> <li><code>disabled</code>: The message content is hidden in the notification.</li> </ul> */
	group_preview?: 'enabled' | 'disabled';
	/** Turns alert notifications for @mentions on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: @mention notifications are turned on.</li> <li><code>disabled</code>: @mention notifications are turned off.</li> </ul> */
	atmentions?: 'enabled' | 'disabled';
	/** Shows or hides the message preview in @mention notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The message content is shown in the notification.</li> <li><code>disabled</code>: The message content is hidden in the notification.</li> </ul> */
	atmentions_preview?: 'enabled' | 'disabled';
	/** Turns alert notifications for bot messages on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Bot notifications are turned on.</li> <li><code>disabled</code>: Bot notifications are turned off.</li> </ul> */
	bot?: 'enabled' | 'disabled';
	/** Shows or hides the message preview in bot notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The message content is shown in the notification.</li> <li><code>disabled</code>: The message content is hidden in the notification.</li> </ul> */
	bot_preview?: 'enabled' | 'disabled';
	/** Turns alert notifications for reactions to your messages on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Reaction notifications are turned on.</li> <li><code>disabled</code>: Reaction notifications are turned off.</li> </ul> */
	reactions?: 'enabled' | 'disabled';
	/** Shows or hides the preview in reaction notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The content is shown in the notification.</li> <li><code>disabled</code>: The content is hidden in the notification.</li> </ul> */
	reactions_preview?: 'enabled' | 'disabled';
	/** Turns alert notifications for hashtags on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Hashtag notifications are turned on.</li> <li><code>disabled</code>: Hashtag notifications are turned off.</li> </ul> */
	hashtags?: 'enabled' | 'disabled';
	/** Shows or hides the message preview in hashtag notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The message content is shown in the notification.</li> <li><code>disabled</code>: The message content is hidden in the notification.</li> </ul> */
	hashtags_preview?: 'enabled' | 'disabled';
	/** Turns alert notifications for message threads (MT) on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Thread notifications are turned on.</li> <li><code>disabled</code>: Thread notifications are turned off.</li> </ul> */
	MT?: 'enabled' | 'disabled';
	/** Shows or hides the message preview in message thread notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The message content is shown in the notification.</li> <li><code>disabled</code>: The message content is hidden in the notification.</li> </ul> */
	MT_preview?: 'enabled' | 'disabled';
};

/** Termination condition for a scheduler's recurrence. */
export type ZohoCliqSchedulersEndsOnObjectInput = {
	/** Termination type.<br> <b>Allowed values</b> <ul> <li><code>never</code>: Runs indefinitely.</li> <li><code>on</code>: Ends on a specific date.</li> <li><code>after</code>: Ends after a fixed number of occurrences.</li> </ul> */
	type: 'never' | 'on' | 'after';
	/** End date of the scheduler.<br> <b>Format</b>: <code>YYYY-MM-DD</code><br> <b>Required when</b>: <code>type</code> is <code>on</code>. Requests without it are rejected. */
	end_date?: string;
	/** Number of occurrences after which the scheduler stops. <ul> <li><b>Minimum</b>: <code>1</code></li> <li><b>Maximum</b>: <code>365</code></li> <li><b>Required when</b>: <code>type</code> is <code>after</code>. Requests without it are rejected.</li> </ul> */
	max_count?: number;
};

/** Recurrence configuration that determines when a scheduler's execution handler is triggered. */
export type ZohoCliqSchedulersRecurrenceObjectInput = {
	/** Recurrence type that determines which of the pattern-specific fields below are applicable.<br> <b>Allowed values</b> <ul> <li><code>daily</code>: The scheduler repeats every <code>interval</code> days.</li> <li><code>weekly</code>: The scheduler repeats every <code>interval</code> weeks, on the… */
	frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
	/** IANA timezone ID, e.g. <code>Asia/Kolkata</code>, <code>America/New_York</code>.<br> <b>Maximum length</b>: <code>35</code> */
	timezone: string;
	/** Time of execution.<br> <b>Format</b>: 24-hour <code>HH:MM</code> */
	time: string;
	/** Interval between executions, in units of the recurrence frequency. For example, a weekly recurrence with an interval of 2 runs every 2 weeks.<br> <b>Minimum</b>: <code>1</code><br> <b>Maximum</b>: Depends on <code>frequency</code>: <code>daily</code> 30, <code>weekly</code> 26,… */
	interval: number;
	ends_on: ZohoCliqSchedulersEndsOnObjectInput;
	/** Days of the week on which the scheduler executes. <ul> <li><b>Minimum items</b>: <code>1</code></li> <li><b>Maximum items</b>: <code>7</code></li> <li><b>Applicable when</b>: <code>frequency</code> is <code>weekly</code></li> </ul> <b>Allowed values</b> <ul> <li><code>sunday</code>: Executes on… */
	days_of_week?: Array<
		| 'sunday'
		| 'monday'
		| 'tuesday'
		| 'wednesday'
		| 'thursday'
		| 'friday'
		| 'saturday'
	>;
	/** Comma-separated day numbers of the month, for example 1,15,28.<br> <b>Maximum length</b>: <code>90</code><br> <b>Applicable when</b>: <code>frequency</code> is <code>monthly</code> or <code>yearly</code> */
	dates?: string;
	/** Day of the week used for week-based recurrence, for example monday.<br> <b>Applicable when</b>: <code>frequency</code> is <code>monthly</code> or <code>yearly</code><br> <b>Allowed values</b> <ul> <li><code>sunday</code>: Uses Sunday as the day of the week.</li> <li><code>monday</code>: Uses… */
	day?:
		| 'sunday'
		| 'monday'
		| 'tuesday'
		| 'wednesday'
		| 'thursday'
		| 'friday'
		| 'saturday';
	/** Comma-separated week numbers of the month, for example 1,3.<br> <b>Maximum length</b>: <code>10</code><br> <b>Applicable when</b>: <code>frequency</code> is <code>monthly</code> */
	weeks?: string;
	/** Condition type for day-of-month recurrence.<br> <b>Applicable when</b>: <code>frequency</code> is <code>monthly</code><br> <b>Allowed values</b> <ul> <li><code>on</code>: Pairs with <code>occurrence</code>.</li> <li><code>before</code>: Pairs with <code>date</code>.</li> <li><code>after</code>:… */
	when?: 'on' | 'before' | 'after';
	/** Day of the month on which the scheduler executes.<br> <b>Applicable when</b>: <code>when</code> is <code>on</code><br> <b>Allowed values</b> <ul> <li><code>first_day</code>: Executes on the first day of the month.</li> <li><code>last_day</code>: Executes on the last day of the month.</li> </ul> */
	occurrence?: 'first_day' | 'last_day';
	/** Day number used with a <code>before</code> or <code>after</code> condition. <ul> <li><b>Minimum</b>: <code>1</code></li> <li><b>Maximum</b>: <code>31</code></li> <li><b>Applicable when</b>: <code>when</code> is <code>before</code> or <code>after</code></li> </ul> */
	date?: number;
	/** Month number. <ul> <li><b>Minimum</b>: <code>1</code></li> <li><b>Maximum</b>: <code>12</code></li> <li><b>Required when</b>: <code>frequency</code> is <code>yearly</code>. Requests without it are rejected.</li> </ul> */
	month?: number;
	/** Week number within the month. <ul> <li><b>Minimum</b>: <code>1</code></li> <li><b>Maximum</b>: <code>5</code></li> <li><b>Applicable when</b>: <code>frequency</code> is <code>yearly</code></li> </ul> */
	week?: number;
};

/** Base64-encoded pagination or sync token used for cursor-based pagination and incremental data sync. */
export type ZohoCliqSchedulersBase64RegexInput = string;

/** Numeric long integer identifier used to reference platform components such as Commands, Functions, Widgets, Message Actions, Schedulers, and Extensions. */
export type ZohoCliqSchedulersLongidRegexInput = string;

/** Name of a scheduler execution handler. Each scheduler has a single handler named "execution_handler" that fires on each scheduled run. */
export type ZohoCliqSchedulersSchedulerExeHandlerNamesRegexInput =
	'execution_handler';

/** Name of a slash command handler. Accepted values: <code>execution_handler</code> (fires on command invocation), <code>suggestion_handler</code> (fires to generate autocomplete suggestions). */
export type ZohoCliqSlashcommandsCOMMANDHANDLERTYPERegexInput =
	| 'execution_handler'
	| 'suggestion_handler';

/** Numeric long integer identifier used to reference platform components such as Commands, Functions, Widgets, Message Actions, Schedulers, and Extensions. */
export type ZohoCliqSlashcommandsLongidRegexInput = string;

export type ZohoCliqAttachmentsAttachment = {
	/** File name of the attachment. */
	name?: string | null;
	/** User who uploaded the attachment. */
	creator?: {
		/** Name of the user. */
		name?: string | null;
		/** Unique ID of the user. */
		id?: string | null;
	} | null;
	/** Time at which the attachment was created, in ISO 8601 format.<br> <b>Format</b>: <code>date-time</code> */
	creation_time?: string | null;
	/** Unique ID of the attachment. */
	attachment_id?: string | null;
	/** Unique ID of the message that carries the attachment. */
	message_id?: string | null;
	/** MIME type of the file. */
	content_type?: string | null;
	/** Actions the current user can perform on the attachment. */
	permissions?: {
		/** Whether the current user can download the attachment. */
		download?: boolean | null;
		/** Whether the current user can edit the attachment. */
		edit?: boolean | null;
		/** Whether the current user can forward the attachment. */
		forward?: boolean | null;
		/** Whether the current user can delete the attachment. */
		delete?: boolean | null;
	} | null;
	/** Present for images and videos. */
	meta?: {
		/** Width of the media in pixels. */
		width?: number | null;
		/** Height of the media in pixels. */
		height?: number | null;
		/** Width of the thumbnail in pixels. */
		thumbnail_width?: number | null;
		/** Height of the thumbnail in pixels. */
		thumbnail_height?: number | null;
	} | null;
	/** Whether the attachment has a thumbnail. */
	has_thumbnail?: boolean | null;
	/** Type of the message that carries the attachment, for example <code>file</code>. */
	message_type?: string | null;
	/** Chat in which the attachment was shared. */
	chat?: {
		/** Title of the chat. */
		title?: string | null;
		/** Unique ID of the chat. */
		id?: string | null;
	} | null;
	/** File size in bytes. */
	size?: string | null;
};

/** Auto Responses of the authenticated user. */
export type ZohoCliqAutoresponsesAutoResponsesSettings = {
	/** When auto responses are active. */
	schedule?: {
		/** Duration for which auto responses stay active.<br> <b>Allowed values</b> <ul> <li><code>forever</code>: Auto responses stay active with no end time.</li> <li><code>one_hour</code>: Auto responses stay active for one hour.</li> <li><code>eight_hours</code>: Auto responses stay active for eight… */
		duration?: string | null;
		/** Start time of auto responses, in ISO 8601 format.<br> <b>Applicable when</b>: <code>duration</code> is <code>custom</code> */
		from_time?: string | null;
		/** End time of auto responses, in ISO 8601 format.<br> <b>Applicable when</b>: <code>duration</code> is <code>custom</code> */
		to_time?: string | null;
	} | null;
	/** Auto responses for users in your organization. */
	internal?: {
		/** Auto response for direct messages from users in your organization. A reply is sent once per sender every 24 hours. Further messages from the same sender within 24 hours get no reply. */
		direct_message?: {
			/** Whether the auto response for direct messages from users in your organization is on. <code>true</code> sends the reply; <code>false</code> does not. */
			enabled?: boolean | null;
			/** Message sent automatically for direct messages from users in your organization.<br> <b>Maximum length</b>: <code>500</code> characters */
			reply?: string | null;
		} | null;
		/** Auto response for channels and group chats. A reply is sent only when you are @mentioned, at most once every 24 hours. */
		channel_and_group?: {
			/** Whether the auto response for channels and group chats is on. <code>true</code> sends the reply; <code>false</code> does not. */
			enabled?: boolean | null;
			/** Message sent automatically for channels and group chats.<br> <b>Maximum length</b>: <code>500</code> characters */
			reply?: string | null;
		} | null;
	} | null;
	/** Auto responses for users outside your organization. */
	external?: {
		/** Auto response for direct messages from users outside your organization. A reply is sent once per sender every 24 hours. Further messages from the same sender within 24 hours get no reply. */
		direct_message?: {
			/** Whether the auto response for direct messages from users outside your organization is on. <code>true</code> sends the reply; <code>false</code> does not. */
			enabled?: boolean | null;
			/** Message sent automatically for direct messages from users outside your organization.<br> <b>Maximum length</b>: <code>500</code> characters */
			reply?: string | null;
		} | null;
		/** Auto response for external channels. A reply is sent only when you are @mentioned, at most once every 24 hours. */
		channel_and_group?: {
			/** Whether the auto response for external channels is on. <code>true</code> sends the reply; <code>false</code> does not. */
			enabled?: boolean | null;
			/** Message sent automatically for external channels.<br> <b>Maximum length</b>: <code>500</code> characters */
			reply?: string | null;
		} | null;
	} | null;
};

/** Represents the response returned after triggering a bot call, including the alert instance ID and associated users. */
export type ZohoCliqBotsBotCallResponse = {
	/** List of user ZUIDs associated with the alert instance */
	user_ids?: Array<string> | null;
	/** Unique ID of the alert instance */
	id?: string | null;
};

/** Response returned after successfully creating a bot. */
export type ZohoCliqBotsBotCreateResponse = {
	/** API endpoint URL for the created bot resource. */
	url?: string | null;
	/** Resource type. */
	type?: string | null;
	/** The created bot object. */
	data?: {
		/** System-generated unique identifier for the bot (derived from name, cannot be changed). */
		unique_name?: string | null;
		/** Display name of the bot as provided in the request. */
		name?: string | null;
		/** Unique numeric ID assigned to the bot. */
		id?: string | null;
		/** Description of the bot as provided in the request. */
		description?: string | null;
		/** Access level of the bot as provided in the request. */
		scope?: string | null;
		/** Team IDs mapped to the bot (present when scope is team). */
		team_ids?: Array<number> | null;
		/** Status messages assigned to the bot. */
		status_messages?: Array<string> | null;
		/** Channel interaction capabilities of the bot. */
		channel_participation?: Array<string> | null;
		/** Indicates whether bot calls are enabled or disabled. */
		calls?: string | null;
		/** List of handlers configured for the bot. Empty at creation time. */
		handlers?: Array<Record<string, ZohoCliqJsonValue>> | null;
		/** Details of the user who created the bot. */
		creator?: {
			/** Name of the creator. */
			name?: string | null;
			/** ZUID of the creator. */
			id?: string | null;
		} | null;
		/** Script execution engine used by the bot. */
		execution_type?: string | null;
		/** Current operational status of the bot. */
		status?: string | null;
		/** Bot category. Always custom for user-created bots. */
		type?: string | null;
		/** Indicates whether this is the default bot for the organization. */
		default?: boolean | null;
		/** Number of users subscribed to the bot. */
		subscriber_count?: number | null;
	} | null;
};

/** Response returned when retrieving the details of a specific bot. */
export type ZohoCliqBotsBotGetResponse = {
	/** API endpoint URL for the retrieved bot resource. */
	url?: string | null;
	/** Resource type. */
	type?: string | null;
	/** Full configuration and details of the bot. */
	data?: {
		/** Unique identifier of the bot. */
		unique_name?: string | null;
		/** Display name of the bot. */
		name?: string | null;
		/** Numeric ID of the bot. */
		id?: string | null;
		/** Description of the bot. */
		description?: string | null;
		/** Access level of the bot. */
		scope?: string | null;
		/** Channel interaction capabilities of the bot. */
		channel_participation?: Array<string> | null;
		/** Handlers configured for the bot. */
		handlers?: Array<{
			/** Handler type. */
			type?: string | null;
			/** Unique ID of the handler (present for menu_handler). */
			id?: string | null;
			/** Display name of the menu action (present for menu_handler). */
			name?: string | null;
			/** Icon reference for the menu action (present for menu_handler). */
			icon?: string | null;
			/** Display position of the menu action (present for menu_handler). */
			position?: number | null;
			/** Sub-actions under the menu handler. */
			sub_actions?: Array<{
				name?: string | null;
				icon?: string | null;
			}> | null;
		}> | null;
		/** User who created the bot. */
		creator?: {
			/** Name of the creator. */
			name?: string | null;
			/** ZUID of the creator. */
			id?: string | null;
		} | null;
		/** Script execution engine used by the bot. */
		execution_type?: string | null;
		/** Current operational status of the bot. */
		status?: string | null;
		/** Bot category. Always custom for user-created bots. */
		type?: string | null;
		/** Indicates whether this is the default bot. */
		default?: boolean | null;
		/** Number of users subscribed to the bot. */
		subscriber_count?: number | null;
		/** Indicates whether bot calls are enabled or disabled. */
		calls?: string | null;
	} | null;
};

/** Response schema returned when a new bot handler is created successfully. */
export type ZohoCliqBotsBotHandlerCreateResponse = {
	/** Endpoint URL of the newly created handler resource. */
	url?: string | null;
	/** Resource type identifier. */
	type?: string | null;
	/** Configuration details of the created handler. */
	data?: {
		/** Deluge source code of the handler. */
		script?: string | null;
		/** Return type expected from the handler script. */
		return_type?: string | null;
		/** List of runtime parameters passed to the handler script. */
		params?: Array<{
			/** Name of the parameter. */
			param_name?: string | null;
			/** Data type of the parameter (e.g., MAP, STRING, BOOLEAN). */
			param_type?: string | null;
		}> | null;
	} | null;
};

/** Response schema returned when fetching the full details of a specific bot handler. */
export type ZohoCliqBotsBotHandlerDetailsResponse = {
	/** Endpoint URL of the handler resource. */
	url?: string | null;
	/** Resource type identifier. */
	type?: string | null;
	/** Full configuration and metadata of the handler. */
	data?: {
		/** Deluge source code of the handler. */
		script?: string | null;
		/** Unique identifier of the handler. */
		handler_id?: string | null;
		/** Display name of the handler (used for menu-type handlers). */
		name?: string | null;
		/** Type of the handler. */
		type?: string | null;
		/** Icon reference for the handler, applicable for menu handlers. */
		icon?: string | null;
		/** Return type expected from the handler script. */
		return_type?: string | null;
		/** List of parameters passed to the handler script at runtime. */
		params?: Array<{
			/** Name of the parameter. */
			param_name?: string | null;
			/** Data type of the parameter (e.g., MAP, STRING). */
			param_type?: string | null;
		}> | null;
	} | null;
};

/** Response schema for bot handler create, update, and fetch operations. */
export type ZohoCliqBotsBotHandlerResponse = {
	/** Endpoint URL for the handler resource. */
	url?: string | null;
	/** Resource type. */
	type?: string | null;
	/** Handler payload. */
	data?: Record<string, ZohoCliqJsonValue> | null;
};

/** Response returned after a successful incoming webhook message delivery. Contains the list of user IDs that received the message. */
export type ZohoCliqBotsBotIncomingWebhookResponse = {
	/** List of user IDs to whom the bot message was successfully delivered. */
	user_ids?: Array<string> | null;
};

/** Response schema for listing bots. */
export type ZohoCliqBotsBotListResponse = {
	/** API endpoint URL for the listed resources. */
	url?: string | null;
	/** Resource type. */
	type?: string | null;
	/** Pagination token to fetch the next page of results. */
	next_token?: string | null;
	/** Token used for incremental synchronization to fetch changes since the last sync. */
	sync_token?: string | null;
	/** IDs of deleted bots returned during incremental sync. */
	deleted?: Array<string> | null;
	/** List of bot objects. */
	data?: Array<{
		/** Unique identifier of the bot. */
		unique_name?: string | null;
		/** Display name of the bot. */
		name?: string | null;
		/** Numeric ID of the bot. */
		id?: string | null;
		/** Description of the bot. */
		description?: string | null;
		/** Access level of the bot. */
		scope?: string | null;
		/** Channel interaction capabilities of the bot. */
		channel_participation?: Array<string> | null;
		/** Handlers configured for the bot. */
		handlers?: Array<{
			/** Handler type. */
			type?: string | null;
			/** Unique ID of the handler (present for menu_handler). */
			id?: string | null;
			/** Display name of the menu action (present for menu_handler). */
			name?: string | null;
			/** Icon reference for the menu action (present for menu_handler). */
			icon?: string | null;
			/** Display position of the menu action (present for menu_handler). */
			position?: number | null;
			/** Sub-actions under the menu handler. */
			sub_actions?: Array<{
				name?: string | null;
				icon?: string | null;
			}> | null;
		}> | null;
		/** User who created the bot. */
		creator?: {
			/** Name of the creator. */
			name?: string | null;
			/** ZUID of the creator. */
			id?: string | null;
		} | null;
		/** Script execution engine used by the bot. */
		execution_type?: string | null;
		/** Current operational status of the bot. */
		status?: string | null;
		/** Bot category. Always custom for user-created bots. */
		type?: string | null;
		/** Indicates whether this is the default bot. */
		default?: boolean | null;
		/** Number of users subscribed to the bot. */
		subscriber_count?: number | null;
		/** Indicates whether bot calls are enabled or disabled. */
		calls?: string | null;
	}> | null;
};

/** Detailed information about an individual subscriber of the bot. */
export type ZohoCliqBotsBotSubscriber = {
	/** The email address of the subscriber, used for identification and communication. */
	email_id?: string | null;
	/** A unique identifier assigned to the subscriber within the system. */
	user_id?: string | null;
	/** The full name of the subscriber. */
	name?: string | null;
};

/** Represents the response structure for fetching subscribers of a specific bot. Contains metadata and a list of subscriber details. */
export type ZohoCliqBotsBotSubscribersResponse = {
	/** The API endpoint URL to retrieve the list of subscribers for the specified bot. */
	url?: string | null;
	/** The type of the response object. Typically indicates the resource or entity being described. */
	type?: string | null;
	/** A token used to synchronize and track the state of the subscribers list across requests. */
	sync_token?: string | null;
	/** An array containing subscriber details associated with the bot. */
	data?: Array<ZohoCliqBotsBotSubscriber> | null;
};

/** Response returned after successfully updating a bot. */
export type ZohoCliqBotsBotUpdateResponse = {
	/** API endpoint URL for the updated bot resource. */
	url?: string | null;
	/** Resource type. */
	type?: string | null;
	/** The updated bot object reflecting all applied changes. */
	data?: {
		/** Unique identifier of the bot (cannot be changed after creation). */
		unique_name?: string | null;
		/** Updated display name of the bot. */
		name?: string | null;
		/** Numeric ID of the bot. */
		id?: string | null;
		/** Updated description of the bot. */
		description?: string | null;
		/** Updated access level of the bot. */
		scope?: string | null;
		/** Updated status messages for the bot. */
		status_messages?: Array<string> | null;
		/** Updated channel interaction capabilities. */
		channel_participation?: Array<string> | null;
		/** Indicates whether bot calls are enabled or disabled. */
		calls?: string | null;
		/** Handlers currently configured for the bot. */
		handlers?: Array<{
			/** Handler type. */
			type?: string | null;
		}> | null;
		/** User who created the bot. */
		creator?: {
			/** Name of the creator. */
			name?: string | null;
			/** ZUID of the creator. */
			id?: string | null;
		} | null;
		/** Script execution engine used by the bot. */
		execution_type?: string | null;
		/** Current operational status of the bot. */
		status?: string | null;
		/** Bot category. Always custom for user-created bots. */
		type?: string | null;
		/** Indicates whether this is the default bot. */
		default?: boolean | null;
		/** Number of users subscribed to the bot. */
		subscriber_count?: number | null;
	} | null;
};

/** Common channel object shape returned by List, Get, and Create. */
export type ZohoCliqChannelsV3Channel = {
	/** Channel id in scope-prefixed format, e.g. O123456789. */
	channel_id?: string | null;
	/** Underlying chat id. Omitted if null. */
	chat_id?: string | null;
	/** Name of the channel, prefixed with */
	name?: string | null;
	/** Name with team suffix for single-team channels. */
	display_name?: string | null;
	/** URL-safe unique channel identifier. */
	unique_name?: string | null;
	/** Description of the channel. Omitted if null. */
	description?: string | null;
	/** Avatar photo id. Omitted if null. */
	photo_id?: string | null;
	/** Scope of the channel.<br> <b>Allowed values</b> <ul> <li><code>organization</code>: Channel for collaboration among the organization's members.</li> <li><code>team</code>: Channel for collaboration within a team or across multiple teams.</li> <li><code>private</code>: Channel for informal… */
	level?: string | null;
	/** Current status of the channel.<br> <b>Allowed values</b> <ul> <li><code>created</code>: The channel is active.</li> <li><code>pending</code>: The channel is waiting for admin approval.</li> <li><code>archived</code>: The channel is not in use. Its conversations are kept, and no actions can be… */
	status?: string | null;
	/** Whether the channel is a default channel. */
	is_default?: boolean | null;
	/** Visibility of the channel.<br> <b>Allowed values</b> <ul> <li><code>open</code>: Anyone can join the channel and it is searchable.</li> <li><code>closed</code>: Members join on an invite and the channel is not searchable.</li> </ul> */
	visibility?: string | null;
	/** Creation timestamp (<a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> format).<br> <b>Format</b>: <code>date-time</code> */
	created_time?: string | null;
	/** Last-modified timestamp (<a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> format).<br> <b>Format</b>: <code>date-time</code> */
	last_modified_time?: string | null;
	/** Channel creator. Omitted if empty. */
	creator?: {
		/** Unique ID of the channel creator. */
		id?: string | null;
		/** Name of the channel creator. */
		name?: string | null;
	} | null;
	/** Associated teams as a map of team_id to team_name. Omitted if empty. */
	teams?: Record<string, string> | null;
	/** Member count. Omitted if null. */
	participant_count?: number | null;
	configurations?: ZohoCliqChannelsV3ChannelConfigurations | null;
	permissions?: ZohoCliqChannelsV3ChannelPermissions | null;
	/** Always present. Contains the caller's membership state for this channel. */
	user_membership?: {
		/** Whether the caller has joined the channel. */
		joined?: boolean | null;
		/** Whether the caller has pinned the channel. */
		pinned?: boolean | null;
		/** Whether the caller has muted the channel. */
		muted?: boolean | null;
		/** Time until which the caller has muted the channel. Present only when the channel is muted.<br> <b>Format</b>: <code>date-time</code> */
		muted_until?: string | null;
		/** Role of the caller in the channel. */
		role?: string | null;
	} | null;
};

/** Partial-update object. Only supplied keys are changed when used in a request body. */
export type ZohoCliqChannelsV3ChannelConfigurations = {
	/** Controls how replies are posted in the channel.<br> <b>Allowed values</b> <ul> <li><code>normal_reply</code>: Replies are posted as normal messages.</li> <li><code>threads</code>: Replies must be posted as threaded replies.</li> <li><code>both</code>: Both normal replies and threaded replies are… */
	reply_mode?: string | null;
	/** Whether join/leave info messages are posted.<br> <b>Allowed values</b> <ul> <li><code>enable</code>: Posts an info message when a user joins or leaves the channel.</li> <li><code>disable</code>: Does not post an info message when a user joins or leaves the channel.</li> </ul> */
	leave_join_info?: string | null;
	/** Whether add/remove-member info messages are posted.<br> <b>Allowed values</b> <ul> <li><code>enable</code>: Posts an info message when a user is added to or removed from the channel.</li> <li><code>disable</code>: Does not post an info message when a user is added to or removed from the… */
	add_remove_info?: string | null;
	/** Where meeting chat threads are posted.<br> <b>Allowed values</b> <ul> <li><code>thread</code>: A thread named after the meeting is created for the meeting conversation.</li> <li><code>channel</code>: Meeting chat messages appear directly in the channel.</li> <li><code>host_choice</code>: The… */
	meeting_chat_type?: string | null;
	/** Controls the use of custom emojis and stickers in the channel. For example, <code>all_allowed</code> allows all custom emojis and stickers. */
	custom_emoji_usage?: string | null;
	/** Allows or restricts client users.<br> <b>Allowed values</b> <ul> <li><code>enable</code>: Allows client users in the channel.</li> <li><code>disable</code>: Restricts client users from the channel.</li> </ul> */
	allow_client_user?: string | null;
	/** Auto-follow action for channel threads.<br> <b>Allowed values</b> <ul> <li><code>enable</code>: Users automatically follow the threads of the channel.</li> <li><code>disable</code>: Users do not automatically follow the threads of the channel.</li> </ul> */
	auto_follow_threads?: string | null;
};

export type ZohoCliqChannelsV3ChannelMember = {
	/** ZUID of the member. */
	user_id?: string | null;
	/** Email of the member. */
	email_id?: string | null;
	/** Display name of the member. */
	name?: string | null;
	/** Role of the member in the channel.<br> <b>Allowed values</b> <ul> <li><code>super_admin</code>: Super admin of the channel.</li> <li><code>admin</code>: Admin of the channel.</li> <li><code>moderator</code>: Moderator of the channel.</li> <li><code>participant</code>: Member of the channel.</li>… */
	role?: string | null;
};

export type ZohoCliqChannelsV3ChannelMemberError = {
	/** ZUID of the member that failed. */
	user_id?: string | null;
	/** Email of the member that failed. */
	email_id?: string | null;
	/** Machine-readable error code, for example <code>ALREADY_MEMBER</code>, <code>NOT_MEMBER</code>, <code>NOT_ORG_USER</code>, <code>UNRESOLVABLE_EMAIL</code>, <code>ROLE_ALREADY_SET</code> or <code>ROLE_NOT_ELIGIBLE</code>. */
	code?: string | null;
	/** Human-readable error message. */
	message?: string | null;
};

/** Role-specific permission toggles. All fields are boolean. */
export type ZohoCliqChannelsV3ChannelPermissionSet = {
	/** Whether the role can send messages in the channel. */
	send_message?: boolean | null;
	/** Whether the role can edit the channel information. */
	edit_channel_info?: boolean | null;
	/** Whether the role can delete the channel. */
	delete_channel?: boolean | null;
	/** Whether the role can archive the channel. */
	archive_channel?: boolean | null;
	/** Whether the role can clear all messages in the channel. */
	clear_all_messages?: boolean | null;
	/** Whether the role can add members to the channel. */
	add_participant?: boolean | null;
	/** Whether the role can remove members from the channel. */
	remove_participant?: boolean | null;
	/** Whether the role can mention users in the channel. */
	mention_users?: boolean | null;
	/** Whether the role can unarchive the channel. */
	unarchive_channel?: boolean | null;
	/** Whether the role can leave the channel. */
	leave_channel?: boolean | null;
	/** Whether the role can use special mentions such as <code>@all</code> and <code>@online</code>. */
	special_mentions?: boolean | null;
	/** Whether the role can edit its own messages. */
	edit_my_msg?: boolean | null;
	/** Whether the role can delete its own messages. */
	delete_my_msg?: boolean | null;
	/** Whether the role can start video conferences in the channel. */
	video_conference?: boolean | null;
	/** Whether the role can post sticky messages in the channel. */
	sticky_message?: boolean | null;
	/** Whether the role can start audio conferences in the channel. */
	audio_conference?: boolean | null;
	/** Whether the role can post replies in the channel. */
	post_reply?: boolean | null;
	/** Whether the role can delete messages posted by others. */
	delete_others_message?: boolean | null;
	/** Whether the role can use prime time announcements in the channel. */
	prime_time?: boolean | null;
	/** Whether the role can close threads in the channel. */
	close_thread?: boolean | null;
	/** Whether the role can manage chat apps in the channel. */
	manage_chat_apps?: boolean | null;
};

/** Role-based permission matrix. In a PATCH request, include only the roles you want to update. */
export type ZohoCliqChannelsV3ChannelPermissions = {
	admin_permission?: ZohoCliqChannelsV3ChannelPermissionSet | null;
	moderator_permission?: ZohoCliqChannelsV3ChannelPermissionSet | null;
	member_permission?: ZohoCliqChannelsV3ChannelPermissionSet | null;
};

export type ZohoCliqChannelsV3MyMembership = {
	/** Unique ID of the channel. */
	channel_id?: string | null;
	/** Unique ID of the underlying chat. Omitted if null. */
	chat_id?: string | null;
	/** Whether the caller has pinned the channel. */
	pinned?: boolean | null;
	/** Whether the caller has muted the channel. */
	muted?: boolean | null;
	/** Role of the caller in the channel. */
	role?: string | null;
	/** Present and set to false when the caller has not joined the channel; other fields are omitted in that case except channel_id and chat_id. */
	joined?: boolean | null;
};

/** Detailed information about a chat member. */
export type ZohoCliqChatsMembers = {
	/** Unique identifier of the user. */
	user_id?: string | null;
	/** Email address of the user. */
	email_id?: string | null;
	/** Full name of the user. */
	name?: string | null;
};

/** Response object containing members of a chat. */
export type ZohoCliqChatsRetrieveChatMembers = {
	/** List of members in the chat with detailed user information. */
	members?: Array<ZohoCliqChatsMembers> | null;
};

/** Represents a chat object with comprehensive details including metadata, participants, and message information. */
export type ZohoCliqChatsV3Chat = {
	/** Display name of the chat. */
	name?: string | null;
	/** Unique identifier for the chat. */
	chat_id?: string | null;
	/** Type of chat: channel, bot, entity_chat, direct_message, group_chat, crossproduct_custom_chat, thread, or unknown. */
	chat_type?: string | null;
	/** Number of participants in the chat. */
	participant_count?: number | null;
	/** Timestamp when the chat was created (<a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> format). */
	created_time?: string | null;
	/** Timestamp when the chat was last active or modified (<a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> format). */
	last_modified_time?: string | null;
	/** Whether the chat is pinned by the current user. */
	pinned?: boolean | null;
	/** Whether the current user has been removed from this chat. */
	removed?: boolean | null;
	/** Details of the user who created the chat. */
	creator?: {
		/** Unique identifier of the creator. */
		id?: string | null;
		/** Display name of the creator. */
		name?: string | null;
	} | null;
	/** Summary of the last message in the chat, if available. */
	last_message_info?: Record<string, ZohoCliqJsonValue> | null;
	/** Timestamp of the first unread message, if any. */
	unread_time?: string | null;
	/** Number of unread messages in the chat. */
	unread_message_count?: number | null;
	/** Historical chat names, if the chat has been renamed. */
	previous_titles?: string | null;
	/** ID of the thread head message. Present only for thread chats. */
	thread_message_id?: string | null;
	/** Chat ID of the parent. Present only for thread chats. */
	parent_chat_id?: string | null;
};

/** Datastores API response envelope. */
export type ZohoCliqDatastoresDatastoreResponse = {
	url?: string | null;
	type?: string | null;
	data?: Record<string, ZohoCliqJsonValue> | null;
};

/** Response schema for listing records from a datastore, including pagination information and a list of records. */
export type ZohoCliqDatastoresListrecordsResponse = {
	/** API endpoint URL for the records resource. */
	url?: string | null;
	/** Resource type identifier. */
	type?: string | null;
	/** Opaque token encoding the current sync position; pass as next_token in subsequent requests for incremental sync. */
	sync_token?: string | null;
	/** Array of record objects returned from the datastore. */
	list?: Array<Record<string, ZohoCliqJsonValue>> | null;
};

/** Response envelope returned when a datastore record is retrieved or updated. */
export type ZohoCliqDatastoresUpdaterecordResponse = {
	/** API endpoint URL for the record resource. */
	url?: string | null;
	/** Resource type identifier. */
	type?: string | null;
	/** The record's field values along with system-managed metadata fields. */
	data?: {
		/** Unix epoch timestamp (ms) when the record was last modified. */
		modified_time?: string | null;
		/** Unix epoch timestamp (ms) when the record was first created. */
		added_time?: string | null;
		/** Unique numeric identifier of the record. */
		id?: string | null;
	} | null;
};

/** Current DND preference settings for the user. */
export type ZohoCliqDndsettingsDndPreferencesResponse = {
	/** Time range for quiet hours in HH:MM-HH:MM format. */
	quiet_hours?: string | null;
	/** Comma-separated list of days when DND is active. */
	quiet_days?: string | null;
};

/** Response returned when listing extension handler execution records. */
export type ZohoCliqExtensionsExtensionExecutionRecordResponse = {
	status?: string | null;
	code?: number | null;
	data?: {
		logs?: Array<{
			execution_time?: string | null;
			status?: string | null;
			error?: string | null;
		}> | null;
	} | null;
};

/** Response returned after creating a new extension lifecycle handler. */
export type ZohoCliqExtensionsExtensionHandlerCreateResponse = {
	status?: string | null;
	code?: number | null;
	data?: {
		handler_name?: string | null;
		function_id?: string | null;
	} | null;
};

/** Response returned when retrieving extension handler details. */
export type ZohoCliqExtensionsExtensionHandlerGetResponse = {
	status?: string | null;
	code?: number | null;
	data?: {
		handler_name?: string | null;
		function_id?: string | null;
		code?: string | null;
	} | null;
};

/** Response returned after updating an extension lifecycle handler. */
export type ZohoCliqExtensionsExtensionHandlerUpdateResponse = {
	status?: string | null;
	code?: number | null;
	data?: {
		handler_name?: string | null;
		function_id?: string | null;
	} | null;
};

/** Response returned when retrieving multiple extension properties. Keys are property names; values are their current string values. */
export type ZohoCliqExtensionsExtensionPropertiesGetResponse = {
	api_key?: string | null;
	region?: string | null;
	max_retries?: string | null;
};

/** Response returned after adding or updating extension properties. Contains only the key-value pairs that were submitted in the request. */
export type ZohoCliqExtensionsExtensionPropertiesUpdateResponse = Record<
	string,
	string
>;

/** Response returned when retrieving a single extension property. */
export type ZohoCliqExtensionsExtensionPropertySingleResponse = {
	api_key?: string | null;
};

/** Response schema returned when fetching the full details of a specific function handler. */
export type ZohoCliqFunctionsFunctionHandlerDetailsResponse = {
	/** Endpoint URL of the handler resource. */
	url?: string | null;
	/** Resource type identifier. */
	type?: string | null;
	/** Full configuration and runtime parameter details of the handler. */
	data?: {
		/** Deluge source code of the handler. */
		script?: string | null;
		/** Return type expected from the handler script. */
		return_type?: string | null;
		/** List of runtime parameters passed to the handler script. */
		params?: Array<{
			/** Name of the parameter. */
			param_name?: string | null;
			/** Data type of the parameter (e.g., MAP, STRING, BOOLEAN). */
			param_type?: string | null;
		}> | null;
	} | null;
};

/** Response schema for function handler operations. */
export type ZohoCliqFunctionsFunctionHandlerResponse = {
	url?: string | null;
	type?: string | null;
	data?: {
		name?: string | null;
		script?: string | null;
		function_id?: string | null;
	} | null;
};

/** Response schema for listing functions. */
export type ZohoCliqFunctionsFunctionListResponse = {
	deleted?: Array<string> | null;
	url?: string | null;
	next_token?: string | null;
	type?: string | null;
	total_count?: number | null;
	sync_token?: string | null;
	data?: Array<Record<string, ZohoCliqJsonValue>> | null;
};

/** Response schema for function create, get, and update operations. */
export type ZohoCliqFunctionsFunctionResponse = {
	/** API endpoint URL for the function resource. */
	url?: string | null;
	/** Resource type. */
	type?: string | null;
	/** Function details. */
	data?: {
		name?: string | null;
		id?: string | null;
		function_type?: string | null;
		handlers?: Array<{
			type?: string | null;
		}> | null;
		creator?: {
			name?: string | null;
			id?: string | null;
		} | null;
		execution_type?: string | null;
		status?: string | null;
		type?: string | null;
		description?: string | null;
		scope?: string | null;
	} | null;
};

export type ZohoCliqKeyboardshortcutsCustomChatOrWidgetEntry = {
	/** Name of the chat or widget. */
	name?: string | null;
	/** Chat or widget identifier. */
	id?: string | null;
	/** Shortcut mapping for Mac (e.g., <code>cmd+option+c</code>). */
	mac?: string | null;
	/** Shortcut mapping for Windows (e.g., <code>ctrl+alt+c</code>). */
	windows?: string | null;
};

export type ZohoCliqKeyboardshortcutsCustomSnippetEntry = {
	/** Name of snippet shortcut. */
	name?: string | null;
	/** Snippet content to be sent when the shortcut is triggered. */
	message?: string | null;
	/** Shortcut mapping for Mac (e.g., <code>cmd+option+o</code>). */
	mac?: string | null;
	/** Shortcut mapping for Windows (e.g., <code>ctrl+alt+o</code>). */
	windows?: string | null;
};

export type ZohoCliqKeyboardshortcutsKeyboardShortcutsObject = {
	/** Basic navigation shortcuts (e.g., interacting with elements, moving sections, moving focus). */
	basic?: Record<string, ZohoCliqKeyboardshortcutsOsShortcut> | null;
	/** Message composer shortcuts (e.g., bold, italic, underline). */
	composer?: Record<string, ZohoCliqKeyboardshortcutsOsShortcut> | null;
	/** Message action shortcuts (e.g., star message, add reaction, go to writing assistant). */
	message_action?: Record<string, ZohoCliqKeyboardshortcutsOsShortcut> | null;
	/** Annotation tool shortcuts (e.g., rectangle, add line, text). */
	annotate?: Record<string, ZohoCliqKeyboardshortcutsOsShortcut> | null;
	/** Media call shortcuts (e.g., mute/unmute, video on/off, temporary unmute). */
	media?: Record<string, ZohoCliqKeyboardshortcutsOsShortcut> | null;
	/** Network navigation shortcuts (e.g., navigate between networks). */
	networks?: Record<string, ZohoCliqKeyboardshortcutsOsShortcut> | null;
	custom?: {
		chat?: Array<ZohoCliqKeyboardshortcutsCustomChatOrWidgetEntry> | null;
		widget?: Array<ZohoCliqKeyboardshortcutsCustomChatOrWidgetEntry> | null;
		snippet?: Array<ZohoCliqKeyboardshortcutsCustomSnippetEntry> | null;
	} | null;
};

export type ZohoCliqKeyboardshortcutsKeyboardShortcutsResponse = {
	keyboard_shortcuts?: ZohoCliqKeyboardshortcutsKeyboardShortcutsObject | null;
};

export type ZohoCliqKeyboardshortcutsOsShortcut = {
	/** Shortcut mapping for Windows (e.g., <code>ctrl+k</code>, <code>ctrl+shift+m</code>). */
	windows?: string | null;
	/** Shortcut mapping for Mac (e.g., <code>cmd+k</code>, <code>cmd+shift+m</code>). */
	mac?: string | null;
};

export type ZohoCliqMentionsGetMentionsResponse = {
	/** Always "mention". */
	type?: string | null;
	/** Whether more results are available. */
	has_more?: boolean | null;
	/** Pagination token. Present only when has_more is true. */
	next_token?: string | null;
	/** Request URL. */
	url?: string | null;
	/** List of mention entries. */
	data?: Array<ZohoCliqMentionsMentionEntry> | null;
};

export type ZohoCliqMentionsMentionChat = {
	/** Chat ID. */
	id?: string | null;
	/** Chat or channel title. */
	title?: string | null;
	/** One of: <code>channel</code>, <code>direct</code>, <code>group</code>, <code>bot</code>, <code>thread</code>. */
	type?: string | null;
	/** One of: <code>open</code>, <code>closed</code>, <code>public</code>, <code>external</code>, <code>team</code>. */
	channel_type?: string | null;
	/** Display name of the channel. */
	channel_display_name?: string | null;
};

export type ZohoCliqMentionsMentionEntry = {
	/** Unique mention entry ID. */
	id?: string | null;
	/** One of: <code>unread</code>, <code>read</code>, <code>deleted</code>. */
	status?: string | null;
	/** One of: <code>mentions</code>, <code>replies</code>. */
	activity_type?: string | null;
	chat?: ZohoCliqMentionsMentionChat | null;
	message?: ZohoCliqMentionsMentionMessage | null;
	mention?: ZohoCliqMentionsMentionMetadata | null;
};

export type ZohoCliqMentionsMentionMessage = {
	/** Message ID. */
	id?: string | null;
	/** One of: <code>text</code>, <code>file</code>, <code>audio</code>, <code>card</code>. [developer input: complete the list] */
	type?: string | null;
	/** <a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> timestamp. */
	time?: string | null;
	/** Message content. */
	content?: Record<string, ZohoCliqJsonValue> | null;
	sender?: ZohoCliqMentionsMentionSender | null;
	/** Original message details if this is a reply. */
	replied_to?: {
		id?: string | null;
		time?: string | null;
		content?: Record<string, ZohoCliqJsonValue> | null;
		sender?: ZohoCliqMentionsMentionSender | null;
	} | null;
};

export type ZohoCliqMentionsMentionMetadata = {
	/** ID of the mentioned user. */
	recipient_id?: string | null;
	/** List of mentioned users or entities. */
	mentioned_users?: Array<ZohoCliqMentionsMentionedUser> | null;
};

export type ZohoCliqMentionsMentionSender = {
	/** Sender ID. */
	id?: string | null;
	/** Sender name. */
	name?: string | null;
};

export type ZohoCliqMentionsMentionedUser = {
	/** User or entity ID. */
	id?: string | null;
	/** Full name of the user or entity, or the name of the group, channel or bot (for example, Scott Fisher). */
	name?: string | null;
	/** Display name (for example, @John). */
	display_name?: string | null;
	/** One of: <code>user</code>, <code>group</code>, <code>channel</code>, <code>bot</code>, <code>participants</code>, <code>available</code>. */
	type?: string | null;
};

/** Response schema for message action handler operations. */
export type ZohoCliqMessageactionsMessageActionHandlerResponse = {
	url?: string | null;
	type?: string | null;
	data?: Record<string, ZohoCliqJsonValue> | null;
};

/** Response schema for listing message actions. */
export type ZohoCliqMessageactionsMessageActionListItemsResponse = {
	url?: string | null;
	type?: string | null;
	/** Token for incremental sync. Pass this in the next request to retrieve only message actions updated since this response. */
	sync_token?: string | null;
	/** Pagination token for the next page of results. */
	next_token?: string | null;
	data?: Array<{
		name?: string | null;
		id?: string | null;
		hint?: string | null;
		scope?: string | null;
		multi_selectable?: boolean | null;
		message_types?: Array<string> | null;
		handlers?: Array<ZohoCliqJsonValue> | null;
		creator?: Record<string, ZohoCliqJsonValue> | null;
		execution_type?: string | null;
		status?: string | null;
		type?: string | null;
	}> | null;
};

/** Response schema for message action create, get, and update operations. */
export type ZohoCliqMessageactionsMessageActionResponse = {
	/** API endpoint URL for the message action resource. */
	url?: string | null;
	/** Resource type. */
	type?: string | null;
	/** Message action details. */
	data?: {
		multi_selectable?: boolean | null;
		name?: string | null;
		id?: string | null;
		handlers?: Array<{
			type?: string | null;
		}> | null;
		creator?: {
			name?: string | null;
			id?: string | null;
		} | null;
		execution_type?: string | null;
		hint?: string | null;
		status?: string | null;
		type?: string | null;
		message_types?: Array<string> | null;
		scope?: string | null;
	} | null;
};

/** Response schema for message action update operations. */
export type ZohoCliqMessageactionsMessageActionUpdateResponse = {
	/** API endpoint URL for the updated message action resource. */
	url?: string | null;
	/** Resource type. */
	type?: string | null;
	/** Updated message action details. */
	data?: {
		name?: string | null;
		id?: string | null;
		hint?: string | null;
		scope?: string | null;
		multi_selectable?: boolean | null;
		message_types?: Array<string> | null;
		team_ids?: Array<number> | null;
		handlers?: Array<ZohoCliqJsonValue> | null;
		creator?: Record<string, ZohoCliqJsonValue> | null;
		execution_type?: string | null;
		status?: string | null;
		type?: string | null;
	} | null;
};

/** Response schema for message action handler update operations. */
export type ZohoCliqMessageactionsUpdateMessageActionHandlerResponse = {
	/** API endpoint URL for the handler resource. */
	url?: string | null;
	/** Handler type. */
	type?: string | null;
	data?: {
		/** Handler name. */
		name?: string | null;
		/** Updated Deluge script source code. */
		script?: string | null;
		/** Unique identifier of the underlying function associated with this handler. */
		function_id?: string | null;
	} | null;
};

/** Response object after forwarding messages. Uses a partial-success model. */
export type ZohoCliqMessagesForwardMessagesResponse = {
	/** Forwarding results data. */
	data?: {
		/** Source chat ID from which messages were forwarded. */
		source_chat_id?: string | null;
		/** Successfully forwarded recipients. */
		forwarded?: {
			/** List of chat IDs where messages were successfully forwarded. */
			chat_ids?: Array<string> | null;
			/** List of user IDs to whom messages were successfully forwarded. */
			user_ids?: Array<string> | null;
		} | null;
		/** List of per-recipient failures with specific error details. */
		failures?: Array<{
			/** Chat ID or user ID that failed. */
			id?: string | null;
			/** Status of the forward attempt. */
			status?: string | null;
			/** Error details for the failure. */
			error?: {
				/** Error code. */
				code?: string | null;
				/** Error message. */
				message?: string | null;
			} | null;
		}> | null;
	} | null;
};

/** Response object for posting messages in a chat/user */
export type ZohoCliqMessagesPostMessageInAChatResponse = {
	/** Unique identifier of the newly posted message */
	message_id?: string | null;
};

/** Response object for message search results containing matching messages and pagination information. */
export type ZohoCliqMessagesSearchMessagesResponse = {
	/** List of messages matching the search criteria. */
	messages?: Array<{
		/** Unique identifier (timestamp) of the message. */
		message_id?: string | null;
		/** When the message was sent (<a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> format). */
		time?: string | null;
		/** ZUID of the user who sent the message. */
		sender?: string | null;
		/** ID of the chat the message belongs to. */
		chat_id?: string | null;
		/** Display name of the chat. */
		chat_title?: string | null;
		/** Message type: text, file, link, etc. */
		type?: string | null;
		/** Message content - structure varies by type. */
		content?: {
			/** Text content of the message (for text type messages). */
			text?: string | null;
			/** Name of the file (for file type messages). */
			file_name?: string | null;
			/** MIME type of the file. */
			file_type?: string | null;
			/** Size of the file in bytes. */
			file_size?: number | null;
		} | null;
		/** Present for channel messages: organization, team, personal, external. */
		channel_type?: string | null;
		/** Unique permalink identifier of the channel, if applicable. */
		channel_unique_id?: string | null;
		/** Star label on the message, if any. */
		star_type?: string | null;
		/** ID of the message being replied to, if this is a reply. */
		reply_message_id?: string | null;
		/** For thread messages - the ID of the parent chat. */
		parent_chat_id?: string | null;
		/** For thread messages - the display name of the parent chat. */
		parent_chat_title?: string | null;
		/** For thread messages - the ID of the thread head message. */
		thread_message_id?: string | null;
		/** For thread messages - the state of the thread. */
		thread_state?: string | null;
	}> | null;
	/** Pass this in the next request to fetch the following page of results. Absent when there are no more results. */
	next_token?: number | null;
	/** The query value that was searched. Included when query was provided. */
	matched_search_value?: string | null;
};

/** Controls when media is downloaded automatically, by media type and network. */
export type ZohoCliqMobilesettingsMediaAutoDownloadSettings = {
	/** Controls automatic download of images.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Images are always downloaded automatically.</li> <li><code>disabled</code>: Images are never downloaded automatically.</li> <li><code>wifi</code>: Images are downloaded automatically only on… */
	images?: string | null;
	/** Controls automatic download of videos.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Videos are always downloaded automatically.</li> <li><code>disabled</code>: Videos are never downloaded automatically.</li> <li><code>wifi</code>: Videos are downloaded automatically only on… */
	videos?: string | null;
	/** Controls automatic download of all other file types.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Other files are always downloaded automatically.</li> <li><code>disabled</code>: Other files are never downloaded automatically.</li> <li><code>wifi</code>: Other files are downloaded… */
	others?: string | null;
};

/** Controls whether media is saved to the device gallery. */
export type ZohoCliqMobilesettingsMediaGallerySettings = {
	/** Controls whether downloaded images are saved to the device gallery.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Downloaded images are saved to the gallery automatically.</li> <li><code>disabled</code>: Downloaded images are not saved to the gallery.</li> </ul> */
	images?: string | null;
	/** Controls whether photos and videos taken in the app are saved to the device gallery.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Camera captures are saved to the gallery automatically.</li> <li><code>disabled</code>: Camera captures are not saved to the gallery.</li> </ul> */
	camera_captures?: string | null;
	/** Controls whether downloaded videos are saved to the device gallery.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Downloaded videos are saved to the gallery automatically.</li> <li><code>disabled</code>: Downloaded videos are not saved to the gallery.</li> </ul> */
	videos?: string | null;
};

/** All mobile settings of the authenticated user, as returned by the GET endpoint. Fields that are not in the update request schema are read-only in this API. */
export type ZohoCliqMobilesettingsMobileSettingsResponse = {
	/** Whether noise cancellation is on for audio and video calls. Read-only in this API. To change it, use the User Preferences API (<code>PUT /settings/user-preferences</code>). */
	av_noise_cancellation?: string | null;
	media_to_gallery?: ZohoCliqMobilesettingsMediaGallerySettings | null;
	/** Conference recording setting. Read-only in this API. To change it, use the User Preferences API (<code>PUT /settings/user-preferences</code>). */
	conference_recording?: string | null;
	/** Last seen setting. Read-only in this API. To change it, use the User Preferences API (<code>PUT /settings/user-preferences</code>). */
	last_seen?: string | null;
	/** Whether file summaries are shown for shared files. */
	file_summary?: string | null;
	/** Whether media is uploaded in high quality. */
	media_upload_quality?: string | null;
	notification?: ZohoCliqMobilesettingsNotificationSettings | null;
	media_auto_download?: ZohoCliqMobilesettingsMediaAutoDownloadSettings | null;
	/** Automatic media download settings for the Android app. Read-only in this API. */
	media_auto_download_android?: ZohoCliqMobilesettingsMediaAutoDownloadSettings | null;
	/** Whether your video is turned off when you join a huddle. Read-only in this API. */
	huddle_join_video_muted?: string | null;
	/** Whether HD video is used in video calls. Read-only in this API. To change it, use the User Preferences API (<code>PUT /settings/user-preferences</code>). */
	av_hd_video?: string | null;
	/** Whether speech detection is on in audio and video calls. Read-only in this API. */
	av_speech_detection?: string | null;
	/** Whether unread message summaries are shown. */
	unread_summary?: string | null;
	/** Whether chat summaries are shown. */
	chat_summary?: string | null;
};

/** Notification settings for each conversation type: alerts, sound, and message preview. */
export type ZohoCliqMobilesettingsNotificationSettings = {
	/** Turns alert notifications for direct messages on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Direct message notifications are turned on.</li> <li><code>disabled</code>: Direct message notifications are turned off.</li> </ul> */
	direct_message?: string | null;
	/** Turns the sound for direct message notifications on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: A sound plays for direct message notifications.</li> <li><code>disabled</code>: Direct message notifications are silent.</li> </ul> */
	direct_message_sound?: string | null;
	/** Shows or hides the message preview in direct message notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The message content is shown in the notification.</li> <li><code>disabled</code>: The message content is hidden in the notification.</li> </ul> */
	direct_message_preview?: string | null;
	/** Turns alert notifications for channel messages on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Channel notifications are turned on.</li> <li><code>disabled</code>: Channel notifications are turned off.</li> </ul> */
	channel?: string | null;
	/** Turns the sound for channel notifications on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: A sound plays for channel notifications.</li> <li><code>disabled</code>: Channel notifications are silent.</li> </ul> */
	channel_sound?: string | null;
	/** Shows or hides the message preview in channel notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The message content is shown in the notification.</li> <li><code>disabled</code>: The message content is hidden in the notification.</li> </ul> */
	channel_preview?: string | null;
	/** Turns alert notifications for group chat messages on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Group notifications are turned on.</li> <li><code>disabled</code>: Group notifications are turned off.</li> </ul> */
	group?: string | null;
	/** Turns the sound for group notifications on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: A sound plays for group notifications.</li> <li><code>disabled</code>: Group notifications are silent.</li> </ul> */
	group_sound?: string | null;
	/** Shows or hides the message preview in group notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The message content is shown in the notification.</li> <li><code>disabled</code>: The message content is hidden in the notification.</li> </ul> */
	group_preview?: string | null;
	/** Turns alert notifications for @mentions on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: @mention notifications are turned on.</li> <li><code>disabled</code>: @mention notifications are turned off.</li> </ul> */
	atmentions?: string | null;
	/** Turns the sound for @mention notifications on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: A sound plays for @mention notifications.</li> <li><code>disabled</code>: @mention notifications are silent.</li> </ul> */
	atmentions_sound?: string | null;
	/** Shows or hides the message preview in @mention notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The message content is shown in the notification.</li> <li><code>disabled</code>: The message content is hidden in the notification.</li> </ul> */
	atmentions_preview?: string | null;
	/** Turns alert notifications for bot messages on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Bot notifications are turned on.</li> <li><code>disabled</code>: Bot notifications are turned off.</li> </ul> */
	bot?: string | null;
	/** Turns the sound for bot notifications on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: A sound plays for bot notifications.</li> <li><code>disabled</code>: Bot notifications are silent.</li> </ul> */
	bot_sound?: string | null;
	/** Shows or hides the message preview in bot notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The message content is shown in the notification.</li> <li><code>disabled</code>: The message content is hidden in the notification.</li> </ul> */
	bot_preview?: string | null;
	/** Turns alert notifications for reactions to your messages on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Reaction notifications are turned on.</li> <li><code>disabled</code>: Reaction notifications are turned off.</li> </ul> */
	reactions?: string | null;
	/** Turns the sound for reaction notifications on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: A sound plays for reaction notifications.</li> <li><code>disabled</code>: Reaction notifications are silent.</li> </ul> */
	reactions_sound?: string | null;
	/** Shows or hides the preview in reaction notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The content is shown in the notification.</li> <li><code>disabled</code>: The content is hidden in the notification.</li> </ul> */
	reactions_preview?: string | null;
	/** Turns alert notifications for hashtags on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Hashtag notifications are turned on.</li> <li><code>disabled</code>: Hashtag notifications are turned off.</li> </ul> */
	hashtags?: string | null;
	/** Turns the sound for hashtag notifications on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: A sound plays for hashtag notifications.</li> <li><code>disabled</code>: Hashtag notifications are silent.</li> </ul> */
	hashtags_sound?: string | null;
	/** Shows or hides the message preview in hashtag notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The message content is shown in the notification.</li> <li><code>disabled</code>: The message content is hidden in the notification.</li> </ul> */
	hashtags_preview?: string | null;
	/** Turns alert notifications for message threads (MT) on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Thread notifications are turned on.</li> <li><code>disabled</code>: Thread notifications are turned off.</li> </ul> */
	MT?: string | null;
	/** Turns the sound for message thread notifications on or off.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: A sound plays for thread notifications.</li> <li><code>disabled</code>: Thread notifications are silent.</li> </ul> */
	MT_sound?: string | null;
	/** Shows or hides the message preview in message thread notifications.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The message content is shown in the notification.</li> <li><code>disabled</code>: The message content is hidden in the notification.</li> </ul> */
	MT_preview?: string | null;
};

/** Response envelope after creating a pin folder. */
export type ZohoCliqMypinsCreatePinCategoryResponse = {
	url?: string | null;
	type?: string | null;
	data?: ZohoCliqMypinsPinCategory | null;
};

/** Response envelope for listing all pin folders. */
export type ZohoCliqMypinsGetPinCategoriesResponse = {
	url?: string | null;
	type?: string | null;
	data?: Array<ZohoCliqMypinsPinCategory> | null;
};

/** Represents a pin folder (chat folder) object. Fields marked <b>conditional</b> are only present when the matching <code>include_fields</code> value is requested.<br><br> <b>Note:</b> The default folder only contains <code>category_id: "default"</code> with no other fields. */
export type ZohoCliqMypinsPinCategory = {
	/** Unique ID of the folder, or <code>"default"</code> for the default folder. */
	category_id?: string | null;
	/** Display title of the folder. */
	title?: string | null;
	/** Emoji or zomoji symbol for the folder. */
	symbol?: string | null;
	/** Whether the folder is expanded or collapsed. */
	state?: string | null;
	/** <b>Conditional</b> - only present when <code>include_fields</code> contains <code>chats</code>. */
	chats?: Array<ZohoCliqMypinsPinnedChat> | null;
};

/** Response envelope after pinning a chat. */
export type ZohoCliqMypinsPinChatResponse = {
	type?: string | null;
	data?: {
		chat_id?: string | null;
		category_id?: string | null;
	} | null;
};

/** Represents a pinned chat entry within a folder. */
export type ZohoCliqMypinsPinnedChat = {
	/** ID of the pinned chat. */
	chat_id?: string | null;
	/** Type of the chat, such as <code>direct_message</code>, <code>bot</code>, <code>channel</code>, <code>group_chat</code>. */
	chat_type?: string | null;
	/** Display name of the chat. */
	name?: string | null;
	/** Number of participants in the chat. */
	participant_count?: number | null;
	/** <b>Conditional</b> - requires both <code>chats</code> and <code>recipients_summary</code> in <code>include_fields</code>. */
	recipients_summary?: Array<{
		/** User ID of the participant. */
		id?: string | null;
		/** Display name of the participant. */
		name?: string | null;
	}> | null;
	/** <b>Conditional</b> - requires both <code>chats</code> and <code>last_message_info</code> in <code>include_fields</code>. */
	last_message_info?: {
		/** Message ID. */
		id?: string | null;
		sender?: {
			id?: string | null;
			name?: string | null;
		} | null;
		/** <a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> datetime of the message. */
		time?: string | null;
		/** Message type. */
		type?: string | null;
		content?: {
			text?: string | null;
		} | null;
	} | null;
	/** Whether the chat is currently pinned. */
	is_pinned?: boolean | null;
};

/** Response envelope after unpinning a chat. */
export type ZohoCliqMypinsUnpinChatResponse = {
	type?: string | null;
	data?: {
		chat_id?: string | null;
	} | null;
};

/** Response envelope after pinning a message. */
export type ZohoCliqPinmessagesAddPinnedMessageResponse = {
	url?: string | null;
	type?: string | null;
	data?: ZohoCliqPinmessagesPinnedMessage | null;
};

/** Response envelope for listing all pinned messages. */
export type ZohoCliqPinmessagesGetPinnedMessagesResponse = {
	url?: string | null;
	type?: string | null;
	/** Pass in subsequent requests to fetch only pins updated since the last sync. */
	sync_token?: string | null;
	data?: Array<ZohoCliqPinmessagesPinnedMessage> | null;
};

/** Response envelope when fetching the primary pinned message. */
export type ZohoCliqPinmessagesGetPrimaryPinnedMessageResponse = {
	url?: string | null;
	type?: string | null;
	data?: ZohoCliqPinmessagesPinnedMessage | null;
};

/** Metadata about the pin itself. */
export type ZohoCliqPinmessagesPinInformation = {
	/** When the pin expires. <code>-1</code> means no expiry. <a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> datetime string when an expiry is set. */
	expiry_time?: (number | string) | null;
	creator?: {
		name?: string | null;
		id?: string | null;
	} | null;
	created_time?: string | null;
	last_modified_time?: string | null;
	/** <code>true</code> if this is the primary (top) pinned message. */
	is_primary?: boolean | null;
};

/** A pinned message object. Contains the original message fields (id, type, content, sender, time, mentions) along with pin-specific fields. */
export type ZohoCliqPinmessagesPinnedMessage = {
	id?: string | null;
	type?: string | null;
	content?: {
		text?: string | null;
	} | null;
	sender?: {
		name?: string | null;
		id?: string | null;
	} | null;
	time?: string | null;
	/** Present only when the message contains mentions. */
	mentions?: Array<{
		name?: string | null;
		id?: string | null;
		type?: string | null;
	}> | null;
	/** Always <code>true</code> for pinned messages. */
	is_pinned?: boolean | null;
	pin_information?: ZohoCliqPinmessagesPinInformation | null;
};

/** Termination condition for a scheduler's recurrence. */
export type ZohoCliqSchedulersEndsOnObject = {
	/** Termination type.<br> <b>Allowed values</b> <ul> <li><code>never</code>: Runs indefinitely.</li> <li><code>on</code>: Ends on a specific date.</li> <li><code>after</code>: Ends after a fixed number of occurrences.</li> </ul> */
	type?: string | null;
	/** End date of the scheduler.<br> <b>Format</b>: <code>YYYY-MM-DD</code><br> <b>Required when</b>: <code>type</code> is <code>on</code>. Requests without it are rejected. */
	end_date?: string | null;
	/** Number of occurrences after which the scheduler stops. <ul> <li><b>Minimum</b>: <code>1</code></li> <li><b>Maximum</b>: <code>365</code></li> <li><b>Required when</b>: <code>type</code> is <code>after</code>. Requests without it are rejected.</li> </ul> */
	max_count?: number | null;
};

/** Recurrence configuration that determines when a scheduler's execution handler is triggered. */
export type ZohoCliqSchedulersRecurrenceObject = {
	/** Recurrence type that determines which of the pattern-specific fields below are applicable.<br> <b>Allowed values</b> <ul> <li><code>daily</code>: The scheduler repeats every <code>interval</code> days.</li> <li><code>weekly</code>: The scheduler repeats every <code>interval</code> weeks, on the… */
	frequency?: string | null;
	/** IANA timezone ID, e.g. <code>Asia/Kolkata</code>, <code>America/New_York</code>.<br> <b>Maximum length</b>: <code>35</code> */
	timezone?: string | null;
	/** Time of execution.<br> <b>Format</b>: 24-hour <code>HH:MM</code> */
	time?: string | null;
	/** Interval between executions, in units of the recurrence frequency. For example, a weekly recurrence with an interval of 2 runs every 2 weeks.<br> <b>Minimum</b>: <code>1</code><br> <b>Maximum</b>: Depends on <code>frequency</code>: <code>daily</code> 30, <code>weekly</code> 26,… */
	interval?: number | null;
	ends_on?: ZohoCliqSchedulersEndsOnObject | null;
	/** Days of the week on which the scheduler executes. <ul> <li><b>Minimum items</b>: <code>1</code></li> <li><b>Maximum items</b>: <code>7</code></li> <li><b>Applicable when</b>: <code>frequency</code> is <code>weekly</code></li> </ul> <b>Allowed values</b> <ul> <li><code>sunday</code>: Executes on… */
	days_of_week?: Array<string> | null;
	/** Comma-separated day numbers of the month, for example 1,15,28.<br> <b>Maximum length</b>: <code>90</code><br> <b>Applicable when</b>: <code>frequency</code> is <code>monthly</code> or <code>yearly</code> */
	dates?: string | null;
	/** Day of the week used for week-based recurrence, for example monday.<br> <b>Applicable when</b>: <code>frequency</code> is <code>monthly</code> or <code>yearly</code><br> <b>Allowed values</b> <ul> <li><code>sunday</code>: Uses Sunday as the day of the week.</li> <li><code>monday</code>: Uses… */
	day?: string | null;
	/** Comma-separated week numbers of the month, for example 1,3.<br> <b>Maximum length</b>: <code>10</code><br> <b>Applicable when</b>: <code>frequency</code> is <code>monthly</code> */
	weeks?: string | null;
	/** Condition type for day-of-month recurrence.<br> <b>Applicable when</b>: <code>frequency</code> is <code>monthly</code><br> <b>Allowed values</b> <ul> <li><code>on</code>: Pairs with <code>occurrence</code>.</li> <li><code>before</code>: Pairs with <code>date</code>.</li> <li><code>after</code>:… */
	when?: string | null;
	/** Day of the month on which the scheduler executes.<br> <b>Applicable when</b>: <code>when</code> is <code>on</code><br> <b>Allowed values</b> <ul> <li><code>first_day</code>: Executes on the first day of the month.</li> <li><code>last_day</code>: Executes on the last day of the month.</li> </ul> */
	occurrence?: string | null;
	/** Day number used with a <code>before</code> or <code>after</code> condition. <ul> <li><b>Minimum</b>: <code>1</code></li> <li><b>Maximum</b>: <code>31</code></li> <li><b>Applicable when</b>: <code>when</code> is <code>before</code> or <code>after</code></li> </ul> */
	date?: number | null;
	/** Month number. <ul> <li><b>Minimum</b>: <code>1</code></li> <li><b>Maximum</b>: <code>12</code></li> <li><b>Required when</b>: <code>frequency</code> is <code>yearly</code>. Requests without it are rejected.</li> </ul> */
	month?: number | null;
	/** Week number within the month. <ul> <li><b>Minimum</b>: <code>1</code></li> <li><b>Maximum</b>: <code>5</code></li> <li><b>Applicable when</b>: <code>frequency</code> is <code>yearly</code></li> </ul> */
	week?: number | null;
};

/** Response returned after a scheduler is deleted. */
export type ZohoCliqSchedulersSchedulerDeleteResponse = {
	/** Confirmation message returned after the scheduler is deleted. */
	message?: string | null;
};

/** Paginated list of schedulers. */
export type ZohoCliqSchedulersSchedulerListResponse = {
	/** Schedulers of the organization in this page. */
	schedulers?: Array<ZohoCliqSchedulersSchedulerResponse> | null;
	/** Cursor to pass as <code>next_token</code> to fetch the next page of schedulers.<br> <b>Maximum length</b>: <code>100</code> */
	next_token?: string | null;
	/** Indicates whether more schedulers are available after this page. */
	has_more?: boolean | null;
};

/** Full representation of a scheduler. */
export type ZohoCliqSchedulersSchedulerResponse = {
	/** Unique identifier of the scheduler.<br> <b>Format</b>: <code>int64</code> */
	id?: number | null;
	/** Name of the scheduler. */
	name?: string | null;
	/** Description of the scheduler. */
	description?: string | null;
	/** Current status of the scheduler.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The scheduler runs according to its recurrence.</li> <li><code>disabled</code>: The scheduler is paused. It is not deleted, and its execution history is kept.</li> </ul> */
	status?: string | null;
	recurrence?: ZohoCliqSchedulersRecurrenceObject | null;
	/** ZUID of the user who created the scheduler. */
	added_by?: string | null;
	/** Creation timestamp in epoch milliseconds.<br> <b>Format</b>: <code>int64</code> */
	created_time?: number | null;
	/** Last update timestamp in epoch milliseconds.<br> <b>Format</b>: <code>int64</code> */
	last_modified_time?: number | null;
};

/** Response returned after a scheduler's status is changed via enable/disable. */
export type ZohoCliqSchedulersSchedulerStatusResponse = {
	/** Unique identifier of the scheduler.<br> <b>Format</b>: <code>int64</code> */
	id?: number | null;
	/** Current status of the scheduler after the operation.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The scheduler runs according to its recurrence.</li> <li><code>disabled</code>: The scheduler is paused. It is not deleted, and its execution history is kept.</li> </ul> */
	status?: string | null;
};

/** Slash Commands API response envelope. */
export type ZohoCliqSlashcommandsSlashCommandResponse = {
	url?: string | null;
	type?: string | null;
	data?: Record<string, ZohoCliqJsonValue> | null;
};

/** Response schema for listing slash commands. */
export type ZohoCliqSlashcommandsListAllSlashCommandsResponse = {
	url?: string | null;
	type?: string | null;
	/** Token for incremental sync. Pass this in the next request to retrieve only commands updated since this response. */
	sync_token?: string | null;
	/** Pagination token for the next page of results. */
	next_token?: string | null;
	data?: Array<{
		name?: string | null;
		id?: string | null;
		handlers?: Array<{
			type?: string | null;
		}> | null;
		creator?: {
			name?: string | null;
			id?: string | null;
		} | null;
		execution_type?: string | null;
		hint?: string | null;
		status?: string | null;
		type?: string | null;
		description?: string | null;
		scope?: string | null;
		max_suggestions?: number | null;
		options?: Record<string, string> | null;
	}> | null;
};

/** Information about the chat containing the starred message. */
export type ZohoCliqStarsChatInformation = {
	/** The unique identifier of the chat. */
	chat_id?: string | null;
	/** The type of chat, for example <code>chat</code> or <code>channel</code>. */
	chat_type?: string | null;
	/** The title of the chat. */
	title?: string | null;
	/** The display name shown for the chat. */
	display_name?: string | null;
	/** Indicates if the user has joined the chat. */
	joined?: boolean | null;
	/** The user ID of the message receiver (for direct chats). */
	receiver?: string | null;
};

/** Content of the starred message. Text messages contain <code>text</code>; file messages contain <code>file_name</code>, <code>file_size</code> and <code>file_url</code>. */
export type ZohoCliqStarsMessageContent = {
	/** The text of the message. Present for text messages. */
	text?: string | null;
	/** The name of the file. Present for file messages. */
	file_name?: string | null;
	/** The size of the file in bytes. Present for file messages. */
	file_size?: number | null;
	/** The URL to download the file. Present for file messages. */
	file_url?: string | null;
};

/** Information about the star applied to a message. */
export type ZohoCliqStarsStarInformation = {
	/** The category of the star. */
	star_type?: string | null;
	/** The previous star type if the message was already starred (returned only on updates). */
	old_star_type?: string | null;
	/** The timestamp when the message was starred (<a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> format). */
	starred_message_time?: string | null;
	/** File permissions associated with the starred message (if applicable). */
	file_permission?: {
		/** Indicates if cross-organization access is allowed. */
		cross_org_policy?: boolean | null;
		/** The scope identifier for file access. */
		file_scope?: string | null;
	} | null;
};

export type ZohoCliqStarsStarMessageResponse = {
	type?: string | null;
	/** The unique identifier of the message. */
	id?: string | null;
	/** The timestamp when the message was sent (<a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> format). */
	time?: string | null;
	sender?: {
		id?: string | null;
		name?: string | null;
	} | null;
	content?: ZohoCliqStarsMessageContent | null;
	is_pinned?: boolean | null;
	star_information?: ZohoCliqStarsStarInformation | null;
	chat_information?: ZohoCliqStarsChatInformation | null;
};

/** A starred message along with its star and chat details. */
export type ZohoCliqStarsStarredMessage = {
	/** The type of the message, for example <code>text</code> or <code>file</code>. */
	type?: string | null;
	/** The unique identifier of the message. */
	id?: string | null;
	/** The timestamp when the message was sent (<a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> format). */
	time?: string | null;
	sender?: {
		id?: string | null;
		name?: string | null;
	} | null;
	content?: ZohoCliqStarsMessageContent | null;
	is_pinned?: boolean | null;
	star_information?: ZohoCliqStarsStarInformation | null;
	chat_information?: ZohoCliqStarsChatInformation | null;
};

export type ZohoCliqTagsTag = {
	/** Unique ID of the hashtag. */
	id?: string | null;
	/** Name of the hashtag.<br> <ul> <li><b>Minimum length</b>: <code>2</code> characters</li> <li><b>Maximum length</b>: <code>30</code> characters</li> <li><b>Notes</b>: Can contain letters, numbers, hyphens, and underscores. No other special characters are allowed.</li> </ul> */
	name?: string | null;
	/** Whether the current user follows the hashtag. */
	followed?: boolean | null;
	/** Whether the hashtag is a default hashtag. */
	default?: boolean | null;
	/** Number of times the hashtag has been used. */
	usage_count?: number | null;
	/** Number of users who follow the hashtag. */
	follower_count?: number | null;
	/** Time at which the hashtag was created, in epoch milliseconds.<br> <ul> <li><b>Format</b>: <code>int64</code></li> </ul> */
	created_time?: number | null;
	/** Time at which the hashtag was last modified, in epoch milliseconds.<br> <ul> <li><b>Format</b>: <code>int64</code></li> </ul> */
	last_modified_time?: number | null;
};

/** Detailed information about a chat member. */
export type ZohoCliqThreadsMembers = {
	/** Unique identifier of the user. */
	user_id?: string | null;
	/** Email address of the user. */
	email_id?: string | null;
	/** Full name of the user. */
	name?: string | null;
};

/** Response containing the details of a main message and its thread information. */
export type ZohoCliqThreadsGetMainMessageResponse = {
	/** Resource ID of the parent entity. */
	parent_resource_id?: string | null;
	/** Information about the sender of the message. */
	sender?: {
		name?: string | null;
		id?: string | null;
	} | null;
	mentions?: Array<{
		name?: string | null;
		id?: string | null;
		type?: string | null;
	}> | null;
	/** Additional thread information. */
	thread_information?: {
		thread_message_id?: string | null;
		title?: string | null;
		follower_count?: number | null;
		message_count?: number | null;
		chat_id?: string | null;
	} | null;
	id?: string | null;
	time?: string | null;
	/** State information of the thread. */
	thread_state_information?: {
		/** Current state of the thread: <code>open</code> if replies are allowed, or <code>closed</code> if the thread has been closed. */
		thread_state?: string | null;
	} | null;
	type?: string | null;
	content?: {
		text?: string | null;
	} | null;
	is_pinned?: boolean | null;
};

/** Response containing the list of followers for a particular thread. */
export type ZohoCliqThreadsGetThreadFollowersResponse = {
	/** List of users following the thread. */
	data?: Array<{
		/** Unique identifier of the user. */
		user_id?: string | null;
		/** Email ID of the user. */
		email_id?: string | null;
		/** Name of the user. */
		name?: string | null;
	}> | null;
};

/** Response object containing members of a chat. */
export type ZohoCliqThreadsRetrieveChatMembers = {
	/** List of members in the chat with detailed user information. */
	members?: Array<ZohoCliqThreadsMembers> | null;
};

/** Response returned after creating a thread. */
export type ZohoCliqThreadsThreadCreationResponse = {
	/** ID of the created thread message. */
	message_id?: string | null;
};

export type ZohoCliqThreadsV3Thread = {
	chat_id?: string | null;
	parent_chat_id?: string | null;
	thread_message_id?: string | null;
	title?: string | null;
	follower_count?: number | null;
	is_follower?: boolean | null;
	/** Current state of the thread: <code>open</code> if replies are allowed, or <code>closed</code> if the thread has been closed. */
	thread_state?: string | null;
	parent_message_sender?: string | null;
	last_message_information?: Record<string, ZohoCliqJsonValue> | null;
};

/** All preferences of the authenticated user. */
export type ZohoCliqUserpreferencesUserPreferencesObject = {
	/** Whether dark mode is on for the Cliq interface.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Dark mode is on.</li> <li><code>disabled</code>: Dark mode is off.</li> </ul> */
	dark_mode?: string | null;
	/** Number of the UI theme in use. */
	ui_theme?: string | null;
	/** Theme setting of the left sidebar.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The left sidebar theme is on.</li> <li><code>disabled</code>: The left sidebar theme is off.</li> </ul> */
	lhs_theme?: string | null;
	/** Whether emojis are displayed in messages.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Emojis are displayed.</li> <li><code>disabled</code>: Emojis are not displayed.</li> </ul> */
	smileys?: string | null;
	/** Emoji preference of the user.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The emoji preference is on.</li> <li><code>disabled</code>: The emoji preference is off.</li> </ul> */
	smileypreference?: string | null;
	/** Message translation mode.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Translation mode is on.</li> <li><code>disabled</code>: Translation mode is off.</li> </ul> */
	translation_mode?: string | null;
	/** Whether the Translate option is shown on messages.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The Translate option is shown.</li> <li><code>disabled</code>: The Translate option is hidden.</li> </ul> */
	show_translate_option?: string | null;
	/** Whether audio processing (noise cancellation) is on for calls and meetings.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Noise cancellation is on.</li> <li><code>disabled</code>: Noise cancellation is off.</li> </ul> */
	av_noise_cancellation?: string | null;
	/** Whether you send HD video in calls and meetings.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: HD video is sent.</li> <li><code>disabled</code>: HD video is not sent.</li> </ul> */
	av_hd_video?: string | null;
	/** Whether Cliq detects that you are speaking while muted and shows an indication.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Speech detection is on.</li> <li><code>disabled</code>: Speech detection is off.</li> </ul> */
	av_speech_detection?: string | null;
	/** Whether picture-in-picture opens automatically for calls and meetings.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Picture-in-picture opens automatically.</li> <li><code>disabled</code>: Picture-in-picture does not open automatically.</li> </ul> */
	av_auto_pip?: string | null;
	/** Whether the live transcript is turned on by default for all meetings.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The live transcript is on by default.</li> <li><code>disabled</code>: The live transcript is off by default.</li> </ul> */
	av_livetranscript_always_on?: string | null;
	/** Font size level of the live transcript. */
	av_livetranscript_fontsize?: string | null;
	/** Whether the live transcript is automatically translated to your Cliq language.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The transcript is translated automatically.</li> <li><code>disabled</code>: The transcript is not translated.</li> </ul> */
	av_translate_livetranscript?: string | null;
	/** Whether sound notifications are on.<br>This setting cannot be changed with <b>Update user preferences</b>.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Sound notifications are on.</li> <li><code>disabled</code>: Sound notifications are off.</li> </ul> */
	sound_notification?: string | null;
	/** Global sound setting for all notifications.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Notification sounds are on.</li> <li><code>disabled</code>: Notification sounds are muted.</li> </ul> */
	global_sound_notify?: string | null;
	/** Whether desktop notifications are on.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Desktop notifications are on.</li> <li><code>disabled</code>: Desktop notifications are off.</li> </ul> */
	desktop_notification?: string | null;
	/** Whether pop-up (toast) notifications are shown.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Pop-up notifications are shown.</li> <li><code>disabled</code>: Pop-up notifications are not shown.</li> </ul> */
	toast_notification?: string | null;
	/** Whether the reading mask accessibility aid is on.<br>This setting cannot be changed with <b>Update user preferences</b>.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The reading mask is on.</li> <li><code>disabled</code>: The reading mask is off.</li> </ul> */
	reading_mask?: string | null;
	/** Type of reading mask.<br>This setting cannot be changed with <b>Update user preferences</b>.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The reading mask type is on.</li> <li><code>disabled</code>: The reading mask type is off.</li> </ul> */
	reading_mask_type?: string | null;
	/** Whether vision assistive features are on.<br>This setting cannot be changed with <b>Update user preferences</b>.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Vision assistive features are on.</li> <li><code>disabled</code>: Vision assistive features are off.</li> </ul> */
	vision_assistive?: string | null;
	/** Type of vision assistive mode.<br>This setting cannot be changed with <b>Update user preferences</b>.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The vision assistive mode is on.</li> <li><code>disabled</code>: The vision assistive mode is off.</li> </ul> */
	vision_assistive_type?: string | null;
	/** Font used in Cliq. <code>-1</code> means the default font. */
	cliq_font?: string | null;
	/** Font size level used in Cliq. */
	cliq_font_size?: string | null;
	/** Font spacing level used in Cliq. */
	cliq_font_spacing?: string | null;
	/** Whether visual notifications are shown for reminders.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Reminder notifications are shown.</li> <li><code>disabled</code>: Reminder notifications are not shown.</li> </ul> */
	reminder_notification?: string | null;
	/** Whether visual notifications are shown for reactions to your messages.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Reaction notifications are shown.</li> <li><code>disabled</code>: Reaction notifications are not shown.</li> </ul> */
	reactions_notification?: string | null;
	/** Comma-separated list of the emojis offered as quick reactions.<br>This setting cannot be changed with <b>Update user preferences</b>. */
	quick_reactions?: string | null;
	/** Conference recording setting.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Conference recording is on.</li> <li><code>disabled</code>: Conference recording is off.</li> </ul> */
	conference_recording?: string | null;
	/** Theme applied in conference calls. */
	conference_theme?: string | null;
	/** Default background applied to your video in calls. */
	video_background?: string | null;
	/** Default filter applied to your video in calls.<br> <b>Allowed values</b> <ul> <li><code>none</code>: No video filter is applied.</li> <li><code>grayscale</code>: A grayscale filter is applied to the video.</li> <li><code>sepia</code>: A sepia filter is applied to the video.</li> </ul> */
	video_filter?: string | null;
	/** Whether contact photos are shown in the chat list.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Contact photos are shown.</li> <li><code>disabled</code>: Contact photos are hidden.</li> </ul> */
	contact_photo?: string | null;
	/** Whether link previews are shown in messages.<br>This setting cannot be changed with <b>Update user preferences</b>.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Link previews are shown.</li> <li><code>disabled</code>: Link previews are hidden.</li> </ul> */
	linkpreview_status?: string | null;
	/** Whether links in messages are underlined.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Links are underlined.</li> <li><code>disabled</code>: Links are not underlined.</li> </ul> */
	underlinelinks?: string | null;
	/** Whether text magnification is on.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Text magnification is on.</li> <li><code>disabled</code>: Text magnification is off.</li> </ul> */
	magnify_text?: string | null;
	/** Whether the focus indicator is shown for keyboard navigation.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The focus indicator is shown.</li> <li><code>disabled</code>: The focus indicator is hidden.</li> </ul> */
	focus_indicator?: string | null;
	/** Whether your last seen time is visible to your contacts.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Your last seen time is visible.</li> <li><code>disabled</code>: Your last seen time is hidden.</li> </ul> */
	last_seen?: string | null;
	/** Whether message content is shown in notifications.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Message content is shown.</li> <li><code>disabled</code>: Message content is hidden.</li> </ul> */
	message_in_notification?: string | null;
	/** Whether your own video is mirrored in group calls.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Your video is mirrored.</li> <li><code>disabled</code>: Your video is not mirrored.</li> </ul> */
	huddle_mirror_video?: string | null;
	/** Status of the huddle pane.<br>This setting cannot be changed with <b>Update user preferences</b>.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The huddle pane is shown.</li> <li><code>disabled</code>: The huddle pane is hidden.</li> </ul> */
	huddle_pane_status?: string | null;
	/** Whether call information is always shown on the group call screen.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Call information is always shown.</li> <li><code>disabled</code>: Call information is not always shown.</li> </ul> */
	huddle_sticky_info?: string | null;
	/** Layout preference during screen sharing in group calls.<br>This setting cannot be changed with <b>Update user preferences</b>.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The screen share layout is on.</li> <li><code>disabled</code>: The screen share layout is off.</li> </ul> */
	huddle_screenshare_layout?: string | null;
	/** Whether you are notified of messages in the conference chat.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: You are notified of conference chat messages.</li> <li><code>disabled</code>: You are not notified of conference chat messages.</li> </ul> */
	huddle_notify_msg?: string | null;
};

/** Response of <b>Get user preferences</b>. */
export type ZohoCliqUserpreferencesUserPreferencesResponse = {
	userpreferences?: ZohoCliqUserpreferencesUserPreferencesObject | null;
};

export type ZohoCliqOperationInputs = {
	'attachments.downloadFile': {
		/** Unique ID of the attachment. Get it from the List attachments response.<br> <b>Pattern</b>: <code>^[a-zA-Z0-9_]+$</code> */
		attachment_id: string;
	};
	'attachments.edit': {
		/** Unique ID of the attachment. Get it from the List attachments response.<br> <b>Pattern</b>: <code>^[a-zA-Z0-9_]+$</code> */
		attachment_id: string;
		/** Replacement file for the attachment.<br> <b>Notes</b>: The file name can be up to 104 characters long. */
		file?: FileInput;
		/** Edited comment for the file.<br> <b>Maximum length</b>: <code>5000</code> */
		comment?: string;
		/** Unique ID of the message that carries the attachment. */
		message_id?: string;
		/** Set to true to notify the chat participants about the edit. */
		notify_edit?: boolean;
	};
	'attachments.get': {
		/** Unique ID of the attachment. Get it from the List attachments response.<br> <b>Pattern</b>: <code>^[a-zA-Z0-9_]+$</code> */
		attachment_id: string;
	};
	'attachments.list': {
		/** Comma-separated media categories to filter by, in one string, for example <code>image,video</code>.<br> <b>Maximum length</b>: <code>200</code> characters in total for the comma-separated string<br> <b>Maximum items</b>: <code>5</code><br> <b>Allowed values</b> <ul> <li><code>image</code>: Image… */
		types?: string;
		/** Comma-separated user IDs or email addresses of the creators.<br> <b>Maximum length</b>: <code>500</code><br> <b>Maximum items</b>: <code>10</code> */
		user_ids?: string;
		/** Comma-separated chat IDs to filter by.<br> <b>Maximum length</b>: <code>1000</code><br> <b>Maximum items</b>: <code>10</code> */
		chat_ids?: string;
		/** Text to search in file names and comments.<br> <b>Maximum length</b>: <code>500</code> */
		search?: string;
		/** Pagination cursor from the previous response.<br> <b>Maximum length</b>: <code>250</code> */
		next_token?: string;
		/** Start of the time range.<br> <b>Format</b>: <code>int64</code><br> <b>Unit</b>: Epoch milliseconds */
		from_time?: number;
		/** End of the time range.<br> <b>Format</b>: <code>int64</code><br> <b>Unit</b>: Epoch milliseconds */
		to_time?: number;
		/** Maximum number of results per page.<br> <b>Default</b>: <code>50</code><br> <b>Maximum</b>: <code>50</code> */
		limit?: number;
	};
	'attachments.upload': {
		/** Files to upload. <ul> <li><b>Minimum items</b>: <code>1</code></li> <li><b>Maximum items</b>: <code>5</code></li> <li><b>Notes</b>: Each file can be up to the maximum allowed size. The file name can be up to 104 characters long.</li> </ul> */
		files: Array<FileInput>;
		/** Comma-separated IDs of the target chats.<br> <b>Maximum length</b>: <code>500</code><br> <b>Maximum items</b>: <code>5</code> */
		chat_ids?: string;
		/** Comma-separated target user IDs or email addresses.<br> <b>Maximum length</b>: <code>500</code><br> <b>Maximum items</b>: <code>5</code> */
		user_ids?: string;
		/** Comma-separated target email addresses, resolved to direct-message chats.<br> <b>Maximum length</b>: <code>500</code><br> <b>Maximum items</b>: <code>5</code> */
		email_ids?: string;
		/** Comma-separated unique names of the target channels.<br> <b>Maximum length</b>: <code>500</code><br> <b>Maximum items</b>: <code>5</code> */
		channel_unique_names?: string;
		/** Comments for the files, one per file. <ul> <li><b>Maximum length</b>: <code>25000</code></li> <li><b>Maximum items</b>: <code>5</code></li> <li><b>Maximum length of each comment</b>: <code>4000</code></li> <li><b>Format</b>: JSON array serialized as a string</li> </ul> */
		comments?: string;
		/** Titles for the files. <ul> <li><b>Maximum length</b>: <code>600</code></li> <li><b>Maximum items</b>: <code>10</code></li> <li><b>Maximum length of each title</b>: <code>50</code></li> <li><b>Format</b>: JSON array serialized as a string</li> </ul> */
		titles?: string;
		/** Buttons for each file. <ul> <li><b>Maximum length</b>: <code>12000</code></li> <li><b>Maximum items</b>: <code>10</code></li> <li><b>Maximum buttons per file</b>: <code>2</code></li> <li><b>Maximum length of the buttons of one file</b>: <code>1200</code></li> <li><b>Format</b>: JSON array… */
		buttons?: string;
		/** ID of the message that the files reply to. */
		reply_to?: string;
		/** ID of the chat from which a private reply originates.<br> <b>Maximum length</b>: <code>100</code> */
		reply_from?: string;
		/** ID of the parent message used to create a thread. */
		thread_message_id?: string;
		/** Set to true to also post in the parent chat when posting to a thread. */
		post_in_parent?: boolean;
		/** Unique name of a bot. When set, the files are sent as this bot.<br> <b>Maximum length</b>: <code>100</code> */
		bot_unique_name?: string;
		/** URL or base64 data of a custom sender image.<br> <b>Maximum length</b>: <code>1024000</code> */
		bot_image?: string;
		/** Custom sender name.<br> <b>Minimum length</b>: <code>1</code> */
		bot_name?: string;
		/** Topic used as the thread title when a thread originates from this message.<br> <b>Maximum length</b>: <code>255</code> */
		message_topic?: string;
		/** Encrypted extension key.<br> <b>Maximum length</b>: <code>250</code> */
		extension_key?: string;
	};
	'autoResponses.getAutoResponsesSettings': Record<string, never>;
	'autoResponses.updateAutoResponsesSettings': {
		/** When auto responses are active. */
		schedule?: {
			/** Duration for which auto responses stay active.<br> <b>Allowed values</b> <ul> <li><code>forever</code>: Auto responses stay active with no end time.</li> <li><code>one_hour</code>: Auto responses stay active for one hour.</li> <li><code>eight_hours</code>: Auto responses stay active for eight… */
			duration?:
				| 'forever'
				| 'one_hour'
				| 'eight_hours'
				| 'one_day'
				| 'one_week'
				| 'two_weeks'
				| 'custom';
			/** Start time of auto responses, in ISO 8601 format.<br> <b>Applicable when</b>: <code>duration</code> is <code>custom</code> */
			from_time?: string;
			/** End time of auto responses, in ISO 8601 format.<br> <b>Applicable when</b>: <code>duration</code> is <code>custom</code> */
			to_time?: string;
		};
		/** Auto responses for users in your organization. */
		internal?: {
			/** Auto response for direct messages from users in your organization. A reply is sent once per sender every 24 hours. Further messages from the same sender within 24 hours get no reply. */
			direct_message?: {
				/** Whether the auto response for direct messages from users in your organization is on. <code>true</code> sends the reply; <code>false</code> does not. */
				enabled?: boolean;
				/** Message sent automatically for direct messages from users in your organization.<br> <b>Maximum length</b>: <code>500</code> characters */
				reply?: string;
			};
			/** Auto response for channels and group chats. A reply is sent only when you are @mentioned, at most once every 24 hours. */
			channel_and_group?: {
				/** Whether the auto response for channels and group chats is on. <code>true</code> sends the reply; <code>false</code> does not. */
				enabled?: boolean;
				/** Message sent automatically for channels and group chats.<br> <b>Maximum length</b>: <code>500</code> characters */
				reply?: string;
			};
		};
		/** Auto responses for users outside your organization. */
		external?: {
			/** Auto response for direct messages from users outside your organization. A reply is sent once per sender every 24 hours. Further messages from the same sender within 24 hours get no reply. */
			direct_message?: {
				/** Whether the auto response for direct messages from users outside your organization is on. <code>true</code> sends the reply; <code>false</code> does not. */
				enabled?: boolean;
				/** Message sent automatically for direct messages from users outside your organization.<br> <b>Maximum length</b>: <code>500</code> characters */
				reply?: string;
			};
			/** Auto response for external channels. A reply is sent only when you are @mentioned, at most once every 24 hours. */
			channel_and_group?: {
				/** Whether the auto response for external channels is on. <code>true</code> sends the reply; <code>false</code> does not. */
				enabled?: boolean;
				/** Message sent automatically for external channels.<br> <b>Maximum length</b>: <code>500</code> characters */
				reply?: string;
			};
		};
	};
	'bots.createHandlerFor': {
		/** Unique numeric identifier of the bot. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#BOT_ID" target="_blank">BOT_ID</a> in the Glossary page. */
		bot_id: string;
		/** Handler type to create.<br> <b>Allowed values</b>: <ul> <li><code>welcome_handler</code>: Executes when a user subscribes to the bot, providing a personalized greeting or onboarding message.</li> <li><code>message_handler</code>: Triggers on incoming messages to the bot, enabling dynamic… */
		type:
			| 'welcome_handler'
			| 'message_handler'
			| 'mention_handler'
			| 'context_handler'
			| 'participation_handler'
			| 'incoming_webhook_handler'
			| 'menu_handler'
			| 'call_handler';
		/** Deluge script source code to execute for the handler.<br> <b>Maximum length</b>: <code>256000</code> characters<br> <b>Maximum size is 250KB.</b><br> <b>Note:</b> Applicable only for <b>Deluge bots</b>. Do not pass <code>script</code> for Webhook bots - use <code>permissions</code> instead. */
		script?: string;
		/** List of data attributes to forward to your server in the webhook payload when the handler fires.<br> <b>Note:</b> Applicable only for <b>Webhook bots</b>. Do not pass <code>permissions</code> for Deluge bots - use <code>script</code> instead.<br> <b>Maximum:</b> 5 permissions per handler.<br>… */
		permissions?: Array<
			'chat' | 'message' | 'user' | 'location' | 'attachments'
		>;
		/** Display name for the menu action, where this name will be shown as the menu action label.<br> <b>Maximum length:</b> 15 characters.<br> <b>Note:</b> Applicable only for <code>menu_handler</code> type. */
		name?: string;
		/** <ul> <li>Custom icon reference for bot menu actions. This icon will be displayed alongside the menu action in the UI.</li> <li>Refer to <b><a href="icons/#overview" target="_blank">icons</a></b> for supported menu action icons that can be used to enhance the UI of the handler's menu action.</li>… */
		icon?: string;
		/** List of sub-actions for menu handlers. <ul> <li>Sub-actions allow you to create nested menu options under a main menu action, providing a structured and organized way to present multiple related actions to users.</li> <li><b>Maximum limit:</b> 5 sub-actions can be defined for a menu… */
		sub_actions?: Array<ZohoCliqBotsSubActionInput>;
	};
	'bots.createNew': {
		/** Defines how the created bot will execute its handlers. The execution type determines the scripting environment for the bot's logic.<br> <b>Allowed values</b>: <ul> <li><code>deluge</code>: Bot handlers will be implemented using Deluge scripts, allowing for complex logic and integration with Zoho… */
		execution_type?: 'deluge' | 'webhook';
		/** Required if <b>execution_type</b> is set to <code>webhook</code>. Requests for webhook bots without it are rejected.<br> <b>Maximum length</b>: 225 characters. <ul> <li>The URL that will be called when the bot's handlers are triggered.</li> <li>This should be a publicly accessible endpoint that… */
		execution_url?: string;
		/** Display name of the bot. Must be unique across the platform and can be updated later.<br> <b>Note:</b> The <code>unique_name</code> (used to identify the bot in API calls) is auto-assigned by Cliq on creation and cannot be changed, even if the display name is updated.<br> <b>Maximum Length</b>:… */
		name: string;
		/** Description of the bot. Provides details about the bot's functionality and purpose.<br> <b>Maximum Length</b>: 300 characters. */
		description: string;
		/** Access level for the bot. Determines the visibility and availability of the bot within the organization.<br> <b>Allowed values</b>: <ul> <li><code>organization</code>: Bot is available to all users in the organization.</li> <li><code>team</code>: Bot is available only to specified teams within… */
		scope: 'organization' | 'team' | 'personal' | 'private';
		/** List of <a href="/cliq/help/restapi/v3/glossary/#TEAM_ID" target="_blank">team_ids</a> that are allowed to access the bot when <code>scope</code> is set to <code>team</code>.<br> <b>Minimum limit</b>: At least 1 team ID when the field is sent.<br> <b>Maximum limit</b>: 4 team IDs can be… */
		team_ids?: Array<number>;
		/** Status messages shown for the bot. These messages will be displayed in the bot's profile or when users interact with the bot.<br> <b>Maximum limit</b>: 10 messages. */
		status_messages?: Array<string>;
		/** Base64-encoded avatar image for the bot. This image will represent the bot in conversations and the list of bots.<br> <b>Format</b>: Base64 data, optionally as a data URI (<code>data:&lt;mime&gt;;base64,...</code>).<br> <b>Maximum length</b>: 3,000,000 characters. */
		image?: string;
		/** Channel participation capabilities of the bot. Defines how the bot can interact in channels.<br> <b>Maximum limit</b>: 3.<br> <b>Allowed values</b>: <ul> <li><code>listen_message</code>: Bot can listen to messages in channels.</li> <li><code>send_message</code>: Bot can send messages to… */
		channel_participation?: Array<
			'listen_message' | 'send_message' | 'auto_follow_thread'
		>;
		/** Enables or disables the Bot Calls feature for this bot. Bot Calls let the bot initiate voice alerts to targeted users for urgent, high-priority notifications. When set to <code>enabled</code>, the bot's <b>Call Handler</b> becomes active and triggers on call state events: <code>ringing</code>,… */
		calls?: 'enabled' | 'disabled';
	};
	'bots.deleteHandlerFrom': {
		/** Unique numeric identifier of the bot. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#BOT_ID" target="_blank">BOT_ID</a> in the Glossary page. */
		bot_id: string;
		/** Type of the handler to be deleted. Determines the event or trigger associated with the handler script.<br> <b>Allowed values</b>: <ul> <li><code>welcome_handler</code>: Executes when a user subscribes to the bot.</li> <li><code>message_handler</code>: Executes when the bot receives a… */
		handler_type:
			| 'message_handler'
			| 'mention_handler'
			| 'welcome_handler'
			| 'context_handler'
			| 'participation_handler'
			| 'incoming_webhook_handler'
			| 'menu_handler'
			| 'call_handler';
		/** ID of the handler. Used for menu handler alone, to target a specific variant of a multi-variant menu handler. */
		handler_id?: number;
	};
	'bots.deleteSpecific': {
		/** Unique numeric identifier of the bot. <b>How to retrieve BOT_ID?</b><br> To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#BOT_ID" target="_blank">BOT_ID</a> in the Glossary page. */
		bot_id: string;
	};
	'bots.getDetailsSpecific': {
		/** Unique numeric identifier of the bot.<br> To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#BOT_ID" target="_blank">BOT_ID</a> in the Glossary page. */
		bot_id: string;
		/** Additonal field to be fetched in the response. By default, the API returns basic details of the bot along with a summary of its handlers (type and count). <br> <b>Allowed value</b><br> <ul> <li><code>subscription_details</code>: Includes the subscription details of the bot in the response.</li>… */
		fields?: 'subscription_details';
	};
	'bots.getDetailsSpecificHandler': {
		/** Unique numeric identifier of the bot. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#BOT_ID" target="_blank">BOT_ID</a> in the Glossary page. */
		bot_id: string;
		/** Type of the handler to fetch details for. Determines the event or trigger associated with the handler script.<br> <b>Allowed values</b>: <ul> <li><code>welcome_handler</code>: Executes when a user subscribes to the bot.</li> <li><code>message_handler</code>: Executes when the bot receives a… */
		handler_type:
			| 'message_handler'
			| 'mention_handler'
			| 'welcome_handler'
			| 'context_handler'
			| 'participation_handler'
			| 'incoming_webhook_handler'
			| 'menu_handler'
			| 'call_handler';
		/** ID of the handler. Used for menu handler alone, to target a specific variant of a multi-variant menu handler. */
		handler_id?: number;
	};
	'bots.list': {
		/** Size of the set to be fetched.<br> Default value is <b>20</b> and maximum allowed value is <b>50</b>.<br> <b>Minimum</b>: <code>1</code> */
		limit?: number;
		/** To fetch the bots which recently got added or updated after the previous request was made.<br> <b>Maximum length</b>: <code>100</code> characters */
		sync_token?: string;
		/** Pagination token to fetch the next set of bots.<br> <b>Maximum length</b>: <code>100</code> characters */
		next_token?: string;
	};
	'bots.listHandlerExecutions': {
		/** Unique identifier of the bot. Format: <code>b-</code> followed by digits. */
		bot_id: string;
		/** Type of the bot handler. Accepted values: <code>welcome_handler</code>, <code>message_handler</code>, <code>mention_handler</code>, <code>context_handler</code>, <code>participation_handler</code>, <code>incoming_webhook_handler</code>, <code>menu_handler</code>,… */
		handler_type:
			| 'welcome_handler'
			| 'message_handler'
			| 'mention_handler'
			| 'context_handler'
			| 'participation_handler'
			| 'incoming_webhook_handler'
			| 'menu_handler'
			| 'configuration_handler'
			| 'call_handler';
		/** ID of a specific action handler variant. */
		handler_id?: number;
		/** Start time of the range used to filter execution records.<br> <b>Format</b>: <code>int64</code><br> <b>Unit</b>: Epoch milliseconds */
		from_time?: number;
		/** End time of the range used to filter execution records.<br> <b>Format</b>: <code>int64</code><br> <b>Unit</b>: Epoch milliseconds */
		to_time?: number;
	};
	'bots.listSubscribers': {
		/** Either the numeric bot ID (e.g. <code>b-1901318000009075007</code>) or the bot's unique name (e.g. <code>supportbot</code>).<br> To learn more, see <a href="/cliq/help/restapi/v3/glossary/#BOT_ID" target="_blank">BOT_ID</a> or <a href="/cliq/help/restapi/v3/glossary/#BOT_UNIQUE_NAME"… */
		bot_id_or_unique_name: string;
		/** Maximum number of subscribers to return. */
		limit?: number;
		/** Pagination token to fetch the next set of subscribers. */
		next_token?: string;
		/** Token to fetch only the subscribers who were added or updated after the previous request was made. */
		sync_token?: string;
		/** Encrypted application key for authentication. Required if the bot belongs to an extension. For bots created within the organization, this parameter is not needed. <br>To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_KEY" target="_blank">EXTENSION_KEY</a>… */
		extension_key?: string;
	};
	'bots.sendIncomingWebhookMessage': {
		/** Unique name of the bot. To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#BOT_UNIQUE_NAME" target="_blank">BOT_UNIQUE_NAME</a> in the Glossary page. */
		bot_unique_name: string;
		/** Comma-separated user IDs to send the message to.<br> <b>Maximum length</b>: <code>3000</code> characters<br> <b>Maximum items</b>: <code>100</code><br> Refer to <a href="/cliq/help/restapi/v3/glossary/#USER_ID" target="_blank">USER_ID</a> in the Glossary page for more details. */
		user_ids?: string;
		/** Encrypted application key for the bot, used as an authentication alternative to OAuth.<br> Refer to <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_KEY" target="_blank">EXTENSION_KEY</a> in the Glossary page.'<br> <b>Maximum length</b>: <code>250</code> characters */
		extension_key?: string;
		/** Pass additional key-value pairs in the request body to provide context to the bot's handler. These parameters are user-defined and can carry any metadata relevant to your integration. <br><br> <b>Rules for Custom Parameters</b> <ul> <li>Up to 50 custom parameters are supported per request.</li>… */
		custom_parameters?: Record<string, ZohoCliqJsonValue>;
	};
	'bots.sendMessage': {
		/** Unique name of the bot to send the message from.<br> To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#BOT_UNIQUE_NAME" target="_blank">BOT_UNIQUE_NAME</a> in the Glossary page. */
		bot_unique_name: string;
		/** Encrypted application key for authentication.<br> <b>Maximum length</b>: <code>250</code> characters */
		extension_key?: string;
		/** Channel unique name to deliver the bot message.<br> To find the unique name of a channel, refer to <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_UNIQUE_NAME" target="_blank">CHANNEL_UNIQUE_NAME</a> in the Glossary page. */
		channel_unique_name?: string;
		/** Comma-separated user IDs to send the message to.<br> <b>Maximum length</b>: <code>3000</code> characters<br> <b>Maximum items</b>: <code>100</code> */
		user_ids?: string;
		/** Plain-text or rich-text message content.<br> <b>Maximum length:</b> 5000 characters. */
		text: string;
		/** Array of action buttons attached to the message. Each button executes an action when clicked.<br> <b>Maximum:</b> 5 buttons.<br> For the full button object structure and supported action types, refer to the <a href="/cliq/help/restapi/v3/buttons/#overview" target="_blank"><b>Buttons… */
		buttons?: Array<Record<string, ZohoCliqJsonValue>>;
		/** Array of structured content blocks (slides) rendered below the card inside the message. Sits at the top level alongside <code>text</code> and <code>card</code> - not nested inside <code>card</code>. Most commonly paired with the <code>modern-inline</code> card theme. Maximum 20 slides.… */
		slides?: Array<{
			/** Slide content type. <br><b>Allowed values</b>: <code>table</code> | <code>list</code> | <code>label</code> | <code>images</code> | <code>text</code> */
			type: 'table' | 'list' | 'label' | 'images' | 'text';
			/** Optional heading displayed above the slide content. */
			title?: string;
			/** Content payload for the slide. Structure depends on <code>type</code>: <ul> <li><b>table</b>: Object with <code>headers</code> (array of strings) and <code>rows</code> (array of objects).</li> <li><b>list</b>: Array of strings.</li> <li><b>label</b>: Array of objects, each with… */
			data?: ZohoCliqJsonValue;
		}>;
		/** Message card object. Use to render a structured interactive card - poll, modern-inline, or prompt.<br> For the full card object structure, available themes, and field definitions, refer to the <a href="/cliq/help/restapi/v3/messagecards/#overview" target="_blank"><b>Message Cards… */
		card?: Record<string, ZohoCliqJsonValue>;
		/** Custom sender details to override the bot's default display name and avatar for this message. */
		bot?: {
			/** Display name shown as the message sender instead of the bot's default name. */
			name?: string;
			/** Publicly accessible HTTPS URL of the avatar image to use for this message.<br> <b>Maximum length:</b> 1,024,000 characters. */
			image?: string;
		};
		/** Message ID to reply to. The new message will be posted as a reply to the specified message.<br> <b>Maximum length:</b> 100 characters. */
		reply_to?: string;
		/** Chat ID of a one-to-one chat. Send it to reply privately in that chat, for example to answer a user who mentioned the bot in a channel.<br> <b>Format</b>: Chat ID (letters, digits, colon, underscore and hyphen) */
		reply_from?: string;
		/** Instant button references used in <code>text</code>. Each key is a reference number, and its value defines the button for that reference.<br> For the reference object structure, see <b><a href="/cliq/help/restapi/v3/buttons/#instant-buttons" target="_blank">Instant buttons</a></b>. */
		references?: Record<string, Record<string, ZohoCliqJsonValue>>;
		/** Topic string used as the thread title when a thread is created from this message. Maximum length: 255 characters. */
		message_topic?: string;
		/** Set to <code>true</code> to automatically mark this message as read for the recipient. */
		mark_as_read?: boolean;
		/** Set to <code>true</code> to send the message synchronously. The response will include <code>chat_id</code> and <code>message_id</code>. */
		sync_message?: boolean;
		/** Chat ID of an existing thread to post the message into. Maximum length: 100 characters. */
		thread_chat_id?: string;
		/** Message UID from which a thread has been originated. Used to associate the message with a specific thread. */
		thread_message_id?: string;
		/** Set to <code>true</code> to also post the message in the parent chat or channel when sending to a thread. */
		post_in_parent?: boolean;
		/** Custom title for a newly created thread.<br> <b>Maximum length:</b> 100 characters. */
		thread_title?: string;
	};
	'bots.triggerCalls': {
		/** Unique identifier of the bot from which bot call needs to be triggered. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#BOT_UNIQUE_NAME" target="_blank">BOT_UNIQUE_NAME</a> in the Glossary page. */
		bot_unique_name: string;
		/** Encrypted application key for authentication. Refer to <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_KEY" target="_blank">EXTENSION_KEY</a> in the Glossary page.<br> <b>Maximum length</b>: <code>250</code> characters */
		extension_key?: string;
		/** The message to be dictated during the call. Required for Text Input.<br> <b>Minimum length</b>: <code>1</code> characters<br> <b>Maximum length</b>: <code>500</code> characters */
		text?: string;
		/** List of user ZUIDs or emails to call.<br> <b>Maximum items</b>: <code>10</code> */
		user_ids?: Array<string>;
		/** Number of retries if the user misses the call. System will retry after 2 minutes.<br> <b>Minimum</b>: <code>1</code><br> <b>Maximum Attempts:</b> 3 */
		retry?: number;
		/** Number of times the message will be dictated.<br> <b>Minimum</b>: <code>1</code><br> <b>Maximum:</b> 3 */
		loop?: number;
		/** List of actions to be displayed as buttons during the call. <br>Each action includes a label, icon, and a specific action with its associated data. <br><b>Maximum items</b>: <code>5</code> */
		actions?: Array<{
			/** Text displayed on the button.<br> <b>Maximum length</b>: <code>20</code> characters */
			label: string;
			/** Style of the button.<br> <b>Allowed values</b> <ul> <li><code>+</code>: A positive action button.</li> <li><code>-</code>: A negative action button.</li> </ul> */
			type?: '+' | '-';
			/** Icon identifier for the button. Can be an image URL or a supported icon keyword (e.g., <code>tick</code>, <code>preview</code>, <code>url</code>). <a href="../icons/#overview" target="_blank">View supported icons</a> */
			icon?: string;
			/** Tooltip or additional message (optional).<br> <b>Maximum Length:</b> 100 characters. */
			hint?: string;
			/** Optional key reference. This can be used to identify the button in the bot handler when the action is triggered.<br> <b>Maximum length</b>: <code>100</code> characters */
			key?: string;
			/** An object containing the type of action the button should perform. */
			action: {
				/** The action type for a button.<br> <b>Allowed values</b>: <ul> <li><code>open.url</code>: Opens a URL.</li> <li><code>invoke.function</code>: Invokes a Deluge function.</li> <li><code>system.api</code>: Performs a Cliq system action, such as starting an audio call.</li>… */
				type:
					| 'open.url'
					| 'invoke.function'
					| 'system.api'
					| 'show.widget'
					| 'preview.url'
					| 'copy'
					| 'invoke.form';
				/** An object with properties for each action type. The required properties depend on the action type specified.<br> Refer to <a href="../buttons/#message-card-buttons" target="_blank">Message Card Buttons</a> for details on the expected data structure for each action type. */
				data: Record<string, ZohoCliqJsonValue>;
			};
		}>;
	};
	'bots.updateExisting': {
		/** Unique numeric identifier of the bot.<br> To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#BOT_ID" target="_blank">BOT_ID</a> in the Glossary page. */
		bot_id: string;
		/** Updated display name of the bot. Must be unique across the platform.<br> <b>Note:</b> Updating the display name does not affect the <code>unique_name</code>, which is permanently assigned by Cliq and cannot be changed.<br> <b>Maximum length:</b> 20 characters. */
		name?: string;
		/** Updated bot description.<br> <b>Maximum length:</b> 300 characters. */
		description?: string;
		/** Updated access level.<br> <b>Allowed values</b>: <ul> <li><code>organization</code>: Bot is available to all users in the organization.</li> <li><code>team</code>: Bot is available only to specified teams within the organization.</li> <li><code>personal</code>: Bot is available only to the… */
		scope?: 'organization' | 'team' | 'personal' | 'private';
		/** List of <a href="/cliq/help/restapi/v3/glossary/#TEAM_ID" target="_blank">team_ids</a> that are allowed to access the bot when <code>scope</code> is set to <code>team</code>.<br> <b>Minimum items</b>: <code>1</code><br> <b>Maximum limit:</b> 4 team IDs can be provided, and this is mandatory when… */
		team_ids?: Array<number>;
		/** Status messages shown for the bot. These messages will be displayed in the bot's profile or when users interact with the bot.<br> <b>Maximum limit:</b> 10 messages.<br> <b>Maximum length</b>: <code>50</code> characters */
		status_messages?: Array<string>;
		/** Updated Base64-encoded avatar image.<br> <b>Format</b>: Base64 data, optionally as a data URI (<code>data:&lt;mime&gt;;base64,...</code>).<br> <b>Maximum length</b>: <code>3000000</code> characters */
		image?: string;
		/** Updated channel participation capabilities of the bot. Defines how the bot can interact in channels.<br> <b>Maximum limit</b>: 3.<br> <b>Allowed values</b>: <ul> <li><code>listen_message</code>: Bot can listen to messages in channels.</li> <li><code>send_message</code>: Bot can send messages to… */
		channel_participation?: Array<
			'listen_message' | 'send_message' | 'auto_follow_thread'
		>;
		/** The server URL where the bot's webhook events are sent. Applicable only for <b>Webhook bots</b>.<br> <b>Maximum length</b>: 225 characters.<br> This field can be updated independently to redirect the bot to a new endpoint without modifying any other configuration. */
		execution_url?: string;
		/** Enables or disables the Bot Calls feature for this bot. When set to <code>enabled</code>, the bot can initiate voice alerts to users and its <b>Call Handler</b> becomes active, firing on call state events: <code>ringing</code>, <code>answered</code>, <code>ended</code>, <code>declined</code>,… */
		calls?: 'enabled' | 'disabled';
	};
	'bots.updateHandlerFor': {
		/** Unique numeric identifier of the bot. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#BOT_ID" target="_blank">BOT_ID</a> in the Glossary page. */
		bot_id: string;
		/** Type of the handler to be updated. Determines the event or trigger that will use the revised handler script or configuration.<br> <b>Allowed values</b>: <ul> <li><code>welcome_handler</code>: Executes when a user subscribes to the bot.</li> <li><code>message_handler</code>: Executes when the bot… */
		handler_type:
			| 'message_handler'
			| 'mention_handler'
			| 'welcome_handler'
			| 'context_handler'
			| 'participation_handler'
			| 'incoming_webhook_handler'
			| 'menu_handler'
			| 'call_handler';
		/** ID of the handler. Used for menu handler alone, to target a specific variant of a multi-variant menu handler. */
		handler_id?: number;
		/** Updated Deluge script source code for the handler.<br> <b>Maximum length</b>: <code>256000</code> characters<br> <b>Maximum size is 250KB.</b><br> <b>Note:</b> Applicable only for <b>Deluge bots</b>. */
		script?: string;
		/** Updated list of data attributes to forward to your server in the webhook payload.<br> <b>Note:</b> Applicable only for <b>Webhook bots</b>.<br> <b>Maximum:</b> 5 permissions per handler.<br> <b>Allowed values</b>: <ul> <li><code>chat</code>: Chat context (chat ID, type, participants).</li>… */
		permissions?: Array<
			'chat' | 'message' | 'user' | 'location' | 'attachments'
		>;
		/** Updated display name for the menu action.<br> <b>Maximum length:</b> 15 characters.<br> <b>Note:</b> Applicable only for <code>menu_handler</code> type. */
		name?: string;
		/** Updated custom icon reference for menu handler variants.<br> <b>Note:</b> Applicable only for <code>menu_handler</code> type. */
		icon?: string;
		/** Updated list of sub-actions for menu handlers. <ul> <li>Sub-actions allow you to create nested menu options under a main menu action, providing a structured and organized way to present multiple related actions to users.</li> <li><b>Maximum limit:</b> 5 sub-actions can be defined for a menu… */
		sub_actions?: Array<ZohoCliqBotsSubActionInput>;
	};
	'channels.addBotTo': {
		/** The unique name of the bot to add to the channel. To learn how to retrieve it, see <a href="/cliq/help/restapi/v3/glossary/#BOT_UNIQUE_NAME" target="_blank">BOT_UNIQUE_NAME</a> in the Glossary page. */
		bot_unique_name: string;
		/** Encrypted application key of the bot. Refer to <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_KEY" target="_blank">EXTENSION_KEY</a> in the Glossary page.<br> <b>Maximum length</b>: <code>250</code> characters */
		extension_key?: string;
		channel_unique_name: string;
	};
	'channels.addMembers': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
		/** Members to add. Each entry needs either <code>user_id</code> or <code>email_id</code>.<br> <b>Minimum items</b>: <code>1</code><br> <b>Maximum items</b>: <code>500</code> */
		members?: Array<
			| {
					/** ZUID of the user to add. */
					user_id: string;
			  }
			| {
					/** Email address of the user to add. */
					email_id: string;
			  }
		>;
		/** IDs of the teams whose users are added to the channel as members. To get team IDs, see the <a href="/cliq/help/restapi/v3/teams/" target="_blank">Teams API</a>.<br> <b>Maximum items</b>: <code>4</code> */
		team_ids?: Array<number>;
		/** Set to <code>true</code> to add the members without posting join info messages in the channel. */
		silent?: boolean;
		/** Set to <code>false</code> to add external users without sending them an invitation email. */
		send_invite_mail?: boolean;
		/** Applies to external channels. Set to <code>false</code> to skip the users from your organization when inviting members.<br> <b>Default</b>: <code>true</code> */
		add_same_org_user?: boolean;
		/** Applies to external channels. Set to <code>false</code> to skip the users from other organizations when inviting members.<br> <b>Default</b>: <code>true</code> */
		invite_other_org_user?: boolean;
	};
	'channels.bulkRemoveMembers': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
		/** Members to remove. Each entry needs either <code>user_id</code> or <code>email_id</code>.<br> <b>Minimum items</b>: <code>1</code><br> <b>Maximum items</b>: <code>500</code> */
		members: Array<
			| {
					/** ZUID of the user to remove. */
					user_id: string;
			  }
			| {
					/** Email address of the user to remove. The user can be from your organization or an external user. */
					email_id: string;
			  }
		>;
		/** Set to <code>true</code> to remove the members without posting remove info messages in the channel. */
		silent?: boolean;
	};
	'channels.bulkUpdateMemberRoles': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
		/** Role-change entries.<br> <b>Minimum items</b>: <code>1</code><br> <b>Maximum items</b>: <code>100</code> */
		members: Array<{
			/** ZUID of the member whose role is changed.<br> <b>Minimum length</b>: <code>1</code> character */
			user_id: string;
			/** New role.<br> <b>Allowed values</b> <ul> <li><code>super_admin</code>: Super admin of the channel.</li> <li><code>admin</code>: Admin of the channel.</li> <li><code>moderator</code>: Moderator of the channel.</li> <li><code>member</code>: Member of the channel.</li> </ul> */
			role: 'super_admin' | 'admin' | 'moderator' | 'member';
		}>;
	};
	'channels.changeStatus': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
		/** Status transition to apply.<br> <b>Allowed values</b> <ul> <li><code>active</code>: Unarchives an archived channel.</li> <li><code>approve</code>: Approves a pending channel.</li> <li><code>reject</code>: Rejects a pending channel.</li> <li><code>archive</code>: Archives an active channel.</li>… */
		status: 'active' | 'approve' | 'reject' | 'archive';
		/** Reason for the status change.<br> <b>Maximum length</b>: <code>500</code> characters<br> <b>Applicable when</b>: <code>status</code> is <code>reject</code>. The value is ignored for the other transitions. */
		reason?: string;
	};
	'channels.create': {
		/** Name of the channel.<br> <b>Minimum length</b>: <code>1</code> character<br> <b>Maximum length</b>: <code>90</code> characters */
		name: string;
		/** Channel scope.<br> <b>Allowed values</b> <ul> <li><code>organization</code>: Channel for collaboration among the organization's members.</li> <li><code>team</code>: Channel for collaboration within a team or across multiple teams.</li> <li><code>private</code>: Channel for informal conversations… */
		level: 'organization' | 'team' | 'private' | 'external';
		/** Description of the channel.<br> <b>Maximum length</b>: <code>10500</code> characters */
		description?: string;
		/** Base64-encoded avatar image of the channel.<br> <b>Format</b>: <code>byte</code><br> <b>Notes</b>: The maximum size is approximately 4 MB. */
		image_data?: string;
		/** Visibility of the channel.<br> <b>Allowed values</b> <ul> <li><code>open</code>: Anyone can join the channel and it is searchable.</li> <li><code>closed</code>: Members join on an invite and the channel is not searchable.</li> </ul> */
		visibility?: 'open' | 'closed';
		/** Legacy alias for <code>visibility</code>. <code>true</code> sets the channel to <code>closed</code>, <code>false</code> sets it to <code>open</code>. Use <code>visibility</code> instead. */
		invite_only?: boolean;
		/** Set to true to make the channel a default channel and add all organization members to it automatically.<br> <b>Applicable when</b>: <code>level</code> is <code>organization</code> */
		is_default?: boolean;
		/** IDs of the teams that the channel belongs to.<br> <b>Maximum items</b>: <code>5</code><br> <b>Applicable when</b>: <code>level</code> is <code>team</code> */
		team_ids?: Array<number>;
		/** ZUIDs of the users to add to the channel on creation.<br> <b>Maximum items</b>: <code>500</code> */
		user_ids?: Array<string>;
		/** Email addresses of the users to invite to the channel on creation.<br> <b>Maximum items</b>: <code>500</code> */
		email_ids?: Array<string>;
		/** ZUIDs of the users to assign as channel admins on creation.<br> <b>Maximum items</b>: <code>50</code> */
		admin_ids?: Array<string>;
		/** ZUIDs of the users to assign as channel moderators on creation.<br> <b>Maximum items</b>: <code>50</code> */
		moderator_ids?: Array<string>;
		configurations?: ZohoCliqChannelsV3ChannelConfigurationsInput;
		admin_permission?: ZohoCliqChannelsV3ChannelPermissionSetInput;
		moderator_permission?: ZohoCliqChannelsV3ChannelPermissionSetInput;
		member_permission?: ZohoCliqChannelsV3ChannelPermissionSetInput;
	};
	'channels.delete': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
		/** Reason for deleting the channel. It is included in the notification sent to the admins.<br> <b>Maximum length</b>: <code>500</code> characters */
		reason?: string;
	};
	'channels.getConfigurations': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
	};
	'channels.getMyMembership': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
	};
	'channels.getPermissions': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
	};
	'channels.getSpecific': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
		/** Comma-separated list of additional blocks to embed in the response.<br> <b>Allowed values</b> <ul> <li><code>configurations</code>: Includes the channel configurations in the response.</li> <li><code>permissions</code>: Includes the channel permissions in the response.</li> </ul> */
		include?: string;
	};
	'channels.join': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
	};
	'channels.leave': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
	};
	'channels.list': {
		/** Maximum number of channels to return per page. <ul> <li><b>Minimum</b>: <code>1</code></li> <li><b>Maximum</b>: <code>200</code></li> <li><b>Notes</b>: Capped server-side at a fixed maximum.</li> </ul> */
		limit?: number;
		/** Set this parameter to true to retrieve only the channels the caller has joined. */
		joined?: boolean;
		/** Filters channels by their current status.<br> <b>Allowed values</b> <ul> <li><code>created</code>: The channel is active.</li> <li><code>pending</code>: The channel is waiting for admin approval.</li> <li><code>archived</code>: The channel is not in use. Its conversations are kept, and no… */
		status?: 'created' | 'pending' | 'archived';
		/** Filters channels by scope.<br> <b>Allowed values</b> <ul> <li><code>organization</code>: Channel for collaboration among the organization's members.</li> <li><code>team</code>: Channel for collaboration within a team or across multiple teams.</li> <li><code>private</code>: Channel for informal… */
		level?: 'organization' | 'team' | 'private' | 'external';
		/** Filters channels by visibility. Takes precedence over <code>invite_only</code> if both are sent.<br> <b>Allowed values</b> <ul> <li><code>open</code>: Anyone can join the channel and it is searchable.</li> <li><code>closed</code>: Members join on an invite and the channel is not searchable.</li>… */
		visibility?: 'open' | 'closed';
		/** Legacy alias for <code>visibility</code>. <code>true</code> maps to <code>closed</code>, <code>false</code> maps to <code>open</code>. */
		invite_only?: boolean;
		/** Set this parameter to true to retrieve only the default channels. */
		default?: boolean;
		/** Case-insensitive search on the channel name. */
		name?: string;
		/** Returns channels last modified after this time.<br> <b>Maximum length</b>: <code>40</code> characters<br> <b>Format</b>: Epoch milliseconds or ISO 8601 */
		modified_after?: string;
		/** Returns channels last modified before this time.<br> <b>Maximum length</b>: <code>40</code> characters<br> <b>Format</b>: Epoch milliseconds or ISO 8601 */
		modified_before?: string;
		/** Returns channels created after this time.<br> <b>Maximum length</b>: <code>40</code> characters<br> <b>Format</b>: Epoch milliseconds or ISO 8601 */
		created_after?: string;
		/** Returns channels created before this time.<br> <b>Maximum length</b>: <code>40</code> characters<br> <b>Format</b>: Epoch milliseconds or ISO 8601 */
		created_before?: string;
		/** Comma-separated list of channel IDs to fetch. To learn how to retrieve these IDs, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page.<br> <b>Maximum length</b>: <code>2000</code> characters<br> <b>Maximum items</b>: <code>100</code> IDs */
		channel_ids?: string;
		/** Comma-separated list of team IDs to filter by team scope. To get team IDs, see the <a href="/cliq/help/restapi/v3/teams/" target="_blank">Teams API</a>.<br> <b>Maximum items</b>: <code>100</code> IDs */
		team_ids?: string;
		/** Comma-separated list of creator user IDs or email addresses to filter by.<br> <b>Maximum items</b>: <code>100</code> entries */
		created_by?: string;
		/** Set this parameter to true to retrieve only the channels pinned by the caller. */
		pinned?: boolean;
		/** Set this parameter to true to retrieve only the channels that have unread messages. */
		unread?: boolean;
		/** Sort field and direction, prefixed with <code>+</code> (ascending) or <code>-</code> (descending). For example, <code>-created_time</code>.<br> <b>Maximum length</b>: <code>100</code> characters */
		order_by?: string;
		/** Base64 pagination cursor used to retrieve the next page of results. Use the <code>next_token</code> value from the previous response.<br> <b>Maximum length</b>: <code>500</code> characters */
		next_token?: string;
		/** Base64 cursor used for incremental (delta) sync. Use the <code>sync_token</code> value from a previous response to get only the channels that changed since then.<br> <b>Maximum length</b>: <code>500</code> characters */
		sync_token?: string;
		/** Returns the channels that the user joined after this time.<br> <b>Maximum length</b>: <code>40</code> characters<br> <b>Format</b>: Epoch milliseconds or ISO 8601 */
		joined_after?: string;
		/** Returns the channels that the user joined before this time.<br> <b>Maximum length</b>: <code>40</code> characters<br> <b>Format</b>: Epoch milliseconds or ISO 8601 */
		joined_before?: string;
	};
	'channels.listMembers': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
		/** Specifies which set of users to return.<br> <b>Default</b>: <code>joined</code><br> <b>Allowed values</b> <ul> <li><code>joined</code>: Returns all the users who have joined the channel.</li> <li><code>allowed</code>: Returns the list of eligible users who can be added to the channel.</li> </ul> */
		mode?: 'joined' | 'allowed';
		/** Maximum number of members to return per page.<br> <b>Minimum</b>: <code>1</code> */
		limit?: number;
		/** Base64 pagination cursor used to retrieve the next page of results. Use the <code>meta.next_token</code> value from the previous response.<br> <b>Maximum length</b>: <code>500</code> characters */
		next_token?: string;
		/** Specifies the type of members to return.<br> <b>Allowed values</b> <ul> <li><code>invited_users</code>: Returns the invited users of an external channel.</li> </ul> */
		type?: 'invited_users';
	};
	'channels.removeSingleMember': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
		/** The ZUID of the member to remove. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#USER_ID" target="_blank">USER_ID</a> in the Glossary page. */
		user_id: string;
	};
	'channels.updateConfigurations': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
		configurations: ZohoCliqChannelsV3ChannelConfigurationsInput;
	};
	'channels.updateMembershipPreference': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
		/** true mutes, false unmutes channel notifications. */
		muted?: boolean;
		/** Duration for which the channel stays muted. <ul> <li><b>Default</b>: <code>-1</code></li> <li><b>Format</b>: <code>int64</code></li> <li><b>Unit</b>: Milliseconds</li> <li><b>Applicable when</b>: <code>muted</code> is <code>true</code></li> <li><b>Notes</b>: Omit the field or set it to… */
		mute_interval?: number;
		/** true pins the channel, false unpins it. */
		pinned?: boolean;
		/** ID of the MyPins folder to pin the channel into. <ul> <li><b>Maximum length</b>: <code>20</code> characters</li> <li><b>Applicable when</b>: <code>pinned</code> is <code>true</code></li> <li><b>Notes</b>: Omit the field to use the default category.</li> </ul> */
		category_id?: string;
	};
	'channels.updateMeta': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
		/** New name of the channel.<br> <b>Maximum length</b>: <code>90</code> characters */
		name?: string;
		/** New description of the channel.<br> <b>Maximum length</b>: <code>10500</code> characters */
		description?: string;
		/** New visibility.<br> <b>Allowed values</b> <ul> <li><code>open</code>: Anyone can join the channel and it is searchable.</li> <li><code>closed</code>: Members join on an invite and the channel is not searchable.</li> </ul> */
		visibility?: 'open' | 'closed';
		/** New scope.<br> <b>Allowed values</b> <ul> <li><code>organization</code>: Channel for collaboration among the organization's members.</li> <li><code>team</code>: Channel for collaboration within a team or across multiple teams.</li> <li><code>private</code>: Channel for informal conversations… */
		level?: 'organization' | 'team' | 'private' | 'external';
		/** New base64-encoded avatar image of the channel.<br> <b>Format</b>: <code>byte</code><br> <b>Notes</b>: The maximum size is approximately 4 MB. */
		image_data?: string;
		/** IDs of the new teams of the channel.<br> <b>Maximum items</b>: <code>5</code><br> <b>Applicable when</b>: <code>level</code> is <code>team</code> */
		team_ids?: Array<number>;
		/** Set to true to promote the channel to a default channel, or false to demote it.<br> <b>Applicable when</b>: <code>level</code> is <code>organization</code> */
		is_default?: boolean;
	};
	'channels.updatePermissions': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
		permissions: ZohoCliqChannelsV3ChannelPermissionsInput;
	};
	'channels.updateSingleMemberRole': {
		/** The unique identifier of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
		/** The ZUID of the member whose role is being updated. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#USER_ID" target="_blank">USER_ID</a> in the Glossary page. */
		user_id: string;
		/** New role for the member.<br> <b>Allowed values</b> <ul> <li><code>super_admin</code>: Super admin of the channel.</li> <li><code>admin</code>: Admin of the channel.</li> <li><code>moderator</code>: Moderator of the channel.</li> <li><code>member</code>: Member of the channel.</li> </ul> */
		role: 'super_admin' | 'admin' | 'moderator' | 'member';
	};
	'chats.addMembersTo': {
		/** The unique identifier of the chat. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** List of user IDs to add to the chat. Must include at least 1 user and can include up to 100 users.<br> */
		user_ids: Array<string>;
	};
	'chats.bulkUpdate': {
		/** The bulk operation to perform on the specified chats.<br> <b>Allowed values</b>: <ul> <li><code>read_status_update</code>: Marks the specified chats as read up to the given <code>last_message_id</code>. Requires <code>read_status</code> and <code>chats</code> fields.</li>… */
		operation: 'read_status_update' | 'clear_unread';
		/** The read status to apply to the specified chats.<br> Applicable for the <code>read_status_update</code> operation only. Required for that operation; requests without it are rejected.<br> <b>Allowed value</b>:<br> <code>read</code> - Marks the specified chats as read. */
		read_status?: 'read';
		/** List of chats to mark as read. Applicable for the <code>read_status_update</code> operation only. Required for that operation; requests without it are rejected.<br> Maximum of <b>100</b> chats per request.<br> */
		chats?: Array<{
			/** Unique identifier of the chat to mark as read. */
			chat_id: string;
			/** The message ID up to which the chat should be marked as read. All messages up to and including this message will be marked read. */
			last_message_id: string;
		}>;
		/** List of chat IDs for which to clear the unread count. Applicable for the <code>clear_unread</code> operation only. Required for that operation; requests without it are rejected.<br> Chats that do not have any unread entries will be skipped without error.<br> <b>Maximum items</b>: 100 chat IDs.<br> */
		chat_ids?: Array<string>;
	};
	'chats.create': {
		/** Type of chat to create. <b>Allowed values</b>: <ul> <li><code>direct_message</code>: A one-to-one chat with another user.</li> <li><code>group_chat</code>: A chat with multiple users, requires a title.</li> </ul> */
		chat_type: 'direct_message' | 'group_chat';
		/** Applicable for the <code>direct_message</code> chat type.<br> <b>Required</b> for the <code>direct_message</code> chat type; requests without it are rejected.<br> User ID of the other participant for direct messages. */
		user_id?: string;
		/** Applicable for the <code>group_chat</code> chat type.<br> <b>Required</b> for the <code>group_chat</code> chat type; requests without it are rejected.<br> List of user IDs to include in the group chat. Must include at least 1 user and can include up to 50 users.<br> */
		user_ids?: Array<string>;
		/** Applicable for the <code>group_chat</code> chat type.<br> Title of the group chat. Required when creating a group chat; requests without it are rejected. */
		title?: string;
	};
	'chats.fork': {
		/** The unique identifier of the source chat. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** The ID of the message from which to fork the chat. The new chat will include messages starting from this message. */
		message_id: string;
		/** User IDs to include in the forked chat.<br> <b>Maximum items</b>: <code>25</code><br> <b>Maximum length</b>: <code>500</code> characters */
		user_ids?: Array<string>;
		/** Whether to include all participants from the original chat in the forked chat. If set to true, the <code>user_ids</code> field will be ignored and all participants will be included. */
		include_participants?: boolean;
		/** Title of the forked chat. Required when creating a forked chat.<br> <b>Maximum length</b>: <code>255</code> characters */
		title: string;
	};
	'chats.get': {
		/** The unique identifier of the chat. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** Comma-separated list of response fields to include.<br> <b>Maximum items</b>: <code>20</code><br> By default, a standard set of fields is returned. Use this parameter to include additional fields or to optimize performance by excluding unnecessary data.<br> <b>Example</b>:… */
		fields?: string;
		/** Comma-separated list of additional data to include in the response.<br> <b>Maximum items</b>: <code>20</code><br> <b>Allowed value</b>: <ul> <li><code>last_message_info</code>: Includes details of the last message in the chat, such as message ID, sender, timestamp, content preview, and message… */
		include?: string;
	};
	'chats.getMembers': {
		/** The unique identifier of the chat. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** Use this parameter to get details of members participating in the chat. Comma-separated list in one string, for example <code>name,email_id</code>.<br> Up to 6 values, comma-separated.<br> <b>Allowed values</b>: <ul> <li><b>user_id</b> - Unique identifier for the user in Cliq.</li>… */
		fields?: string;
		/** Token to fetch the next set of members. Pass the value returned by the previous response unchanged. [Developer input: one-sentence description.]<br> Allowed characters: letters, digits and <code>+ _ - / % =</code> only.<br> <b>Maximum length</b>: <code>10000</code> characters */
		next_token?: string;
	};
	'chats.leave': {
		/** The unique identifier of the chat that you wish to leave. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
	};
	'chats.list': {
		/** Search for chats with names that partially match the provided value.<br> For example, searching with "pro" may return chats named "Project Alpha" and "Product Launch". */
		name?: string;
		/** Filter chats containing recipient.<br> Provide the recipient <code>USER_ID</code> to return chats that include that user as a participant.<br> To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#USER_ID" target="_blank">USER_ID</a> in the Glossary page.<br> For… */
		recipient?: string;
		/** Set this parameter to true to retrieve the list of chats which are muted by the user. */
		muted?: boolean;
		/** The number of chats that has to be retrieved.<br> <b>Minimum</b>: <code>1</code><br> <b>Maximum</b>: <code>100</code> */
		limit?: number;
		/** Gets the list of chats where the last message is sent before the mentioned time. <br> The time should be in <b>epoch milliseconds</b> format.<br>For example, <code>1711929600000</code>. */
		modified_before?: number;
		/** Gets the list of chats where the last message is sent after the mentioned time. <br> The time should be in <b>epoch milliseconds</b> format.<br>For example, <code>1711929600000</code>. */
		modified_after?: number;
		/** Set this parameter to true to retrieve the list of chats which have unsent messages (drafts). */
		drafts?: boolean;
		/** Set this parameter to true to retrieve the list of chats which are pinned by the user. */
		pinned?: boolean;
		/** Set this parameter to true to retrieve the list of chats which are closed by the user. */
		closed?: boolean;
		/** Set this parameter to true to retrieve the list of chats which are joined by the user. */
		joined?: boolean;
		/** Comma-separated list of chat IDs to filter the chats.<br> To learn how to retrieve these IDs, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page.<br> <b>Maximum length</b>: <code>2000</code> characters<br> <b>Maximum items</b>: <code>100</code> */
		chat_ids?: string;
		/** Filter chats that are threads of a specific parent chat. Provide the parent chat's <code>CHAT_ID</code> to return all threads under that chat.<br> To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page.<br> */
		parent_chid?: string;
		/** Filter chats by type. Comma-separated list in one string, for example <code>channel,bot</code>.<br> <b>Maximum items</b>: <code>5</code><br> <b>Allowed values</b>:<br> <ul> <li><code>guests</code> - Chats that include guest users.</li> <li><code>chat</code> - Group chats.</li>… */
		type?: string;
		/** Filters the chats by their read status.<br> <b>Allowed values</b> <ul> <li><code>unread</code>: Returns only the chats that have unread messages.</li> </ul> */
		read_status?: 'unread';
		/** Time when the chats were last synced.<br> <b>Format</b>: <code>int64</code><br> <b>Unit</b>: Epoch milliseconds */
		last_sync_time?: number;
	};
	'chats.listBySearch': {
		/** Search for chats that include this keyword in their names. The search should be case-insensitive and allow for partial matches.<br> <b>Maximum length</b>: 200 characters */
		title?: string;
		/** The maximum number of chats to return.<br> <b>Maximum limit</b>: 500. Default is 500 if not specified. */
		limit?: number;
		/** Search and return only chats last modified before this time.<br> Accepts either epoch time in milliseconds (for example, <code>1711929600000</code>) or <a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> format (for example, <code>2024-04-01T00:00:00Z</code>).<br> Use… */
		modified_before?: string;
		/** Search and return only chats last modified after this time.<br> Accepts either epoch time in milliseconds (for example, <code>1711929600000</code>) or <a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> format (for example, <code>2024-04-01T00:00:00Z</code>).<br> Use… */
		modified_after?: string;
		/** Filter by recipient user ID. Returns chats where this user is a participant. For direct messages, this will be the other participant; for group chats, this can be any member.<br> <b>Maximum length</b>: <code>200</code> characters */
		recipient?: string;
		/** Filter by chat type. Comma-separated list in one string, for example <code>channel,direct_message</code>.<br> <b>Maximum items</b>: <code>5</code><br> <b>Allowed values</b>:<br> <ul> <li><code>channel</code>: Returns channels.</li> <li><code>direct_message</code>: Returns one-to-one chats.</li>… */
		chat_type?: string;
		/** Restrict results to threads belonging to this parent chat. Only applicable when filtering for thread-type chats. */
		parent_chat_id?: string;
		/** Sort results by relevance or recent activity.<br> <b>Allowed values</b>:<br> <ul> <li><code>relevance</code>: Sorts the results by their relevance to the search text.</li> <li><code>recent</code>: Sort by recent activity, with the most recently active chats appearing first. This is the default… */
		sort_by?: 'relevance' | 'recent';
	};
	'chats.mute': {
		/** The unique identifier of the chat that needs to be muted. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** Mute time length in minutes.<br> <b>Format</b>: <code>int64</code><br> <b>Unit</b>: Minutes */
		interval?: number;
	};
	'chats.removeMembersFrom': {
		/** The unique identifier of the chat. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** Comma-separated list of user IDs to remove.<br> <b>Maximum length</b>: <code>3000</code> characters<br> <b>Maximum items</b>: <code>100</code> */
		user_ids: string;
	};
	'chats.sendTypingActivity': {
		/** The unique identifier of the chat. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** The typing activity to send to the chat.<br> <b>Allowed values</b>: <ul> <li><code>typing</code>: Indicates that the user is currently typing a message.</li> <li><code>text_entered</code>: Indicates that the user has entered text but has not yet sent the message.</li>… */
		action: 'typing' | 'text_entered' | 'text_cleared';
	};
	'chats.unmute': {
		/** The unique identifier of the chat that needs to be unmuted. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
	};
	'chats.update': {
		/** The unique identifier of the chat. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** The update operation to perform on the chat.<br> <b>Allowed values</b>:<br> <ul> <li><b>update_title</b>: Updates the visible title of the chat. Requires the <code>title</code> field.</li> <li><b>update_history_status</b>: Controls whether chat history is retained. Requires the… */
		operation?:
			| 'update_title'
			| 'update_history_status'
			| 'mark_as_read'
			| 'mark_as_unread'
			| 'clear_local_history'
			| 'close_chat';
		/** The new title for the chat. Required when <code>operation</code> is <code>update_title</code>; requests without it are rejected.<br> <b>Minimum length</b>: 1 character.<br> <b>Maximum length</b>: 255 characters. */
		title?: string;
		/** The history status for the chat. Required when <code>operation</code> is <code>update_history_status</code>; requests without it are rejected.<br> <b>Allowed values</b>:<br> <ul> <li><b>enabled</b>: Chat history will be retained.</li> <li><b>disabled</b>: Chat history will not be retained.</li>… */
		history_status?: 'enabled' | 'disabled';
		/** The last message ID of the chat till to be read. Required when <code>operation</code> is <code>mark_as_read</code>. */
		last_message_id?: string;
		/** The message from which to start the unread marker. Required when <code>operation</code> is <code>mark_as_unread</code>; requests without it are rejected. */
		message_id?: string;
	};
	'commands.createHandler': {
		/** Unique numeric identifier of the slash command.<br> To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#SLASH_COMMAND_ID" target="_blank">SLASH_COMMAND_ID</a> in the Glossary page.' */
		slash_command_id: ZohoCliqSlashcommandsLongidRegexInput;
		/** Type of the handler to create. Accepted values:<br> <ul> <li><code>execution_handler</code>: Executes on command invocation.</li> <li><code>suggestion_handler</code>: Executes to provide autocomplete suggestions as users type the command.</li> </ul> */
		type: 'execution_handler' | 'suggestion_handler';
		/** Deluge script source code for the handler.<br> <b>Maximum length</b>: <code>256000</code> characters<br> <b>Maximum size:</b> 250KB<br> <b>Note:</b> Applicable only for <b>Deluge commands</b>. Do not pass <code>script</code> for Webhook commands - use <code>permissions</code> instead. */
		script?: string;
		/** List of data attributes to forward to your server in the webhook payload when the handler fires.<br> <b>Note:</b> Applicable only for <b>Webhook commands</b>. Do not pass <code>permissions</code> for Deluge commands - use <code>script</code> instead.<br> <b>Maximum:</b> 5 permissions per… */
		permissions?: Array<'attachments' | 'chat' | 'location' | 'user'>;
	};
	'commands.creatingExtension': {
		/** Defines how the command executes its handlers.<br> <ul> <li><code>deluge</code>: Handler logic runs on Zoho's platform via Deluge scripts. Default when omitted.</li> <li><code>webhook</code>: Handler events are forwarded to your <code>execution_url</code> as POST requests.</li> </ul> */
		execution_type?: 'deluge' | 'webhook';
		/** The URL that Zoho Cliq will POST handler events to when the command is invoked.<br> <b>Required</b> when <code>execution_type</code> is <code>webhook</code>. Requests for webhook commands without it are rejected.<br> <b>Maximum length</b>: 225 characters. */
		execution_url?: string;
		/** Name of the slash command. This is the text that users will type after the "/" to invoke the command. Must be unique within the command's scope.<br> <b>Maximum length</b>: 30 characters<br> <b>Allowed characters</b>: Only lowercase letters. */
		name: string;
		/** Hint shown in the slash command picker to help users understand the command's purpose. Should be concise and descriptive.<br> <b>Maximum length</b>: 128 characters */
		hint: string;
		/** Detailed description of the slash command's functionality. This can provide more in-depth information than the hint and may be shown in command documentation or tooltips.<br> <b>Maximum length</b>: 300 characters */
		description?: string;
		/** Options are additional properties which can alter the output of a /command based on the user's requirements.<br> <b>Maximum size</b>: 5 key-value pairs.<br> <ul> <li><b>Key</b>: Option name - identifies the option (e.g. <code>location</code>, <code>unit</code>).</li> <li><b>Value</b>: Option… */
		options?: Record<string, string>;
		/** Access scope of the slash command. Determines who can see and use the command.<br> <b>Allowed values</b>:<br> <ul> <li><code>organization</code>: Command is available to all users in the organization.</li> <li><code>team</code>: Command is restricted to specific teams. Requires <a… */
		scope: 'organization' | 'team' | 'personal';
		/** List of <a href="/cliq/help/restapi/v3/glossary/#TEAM_ID" target="_blank">team_ids</a> that are allowed to access the command when <code>scope</code> is set to <code>team</code>. Each ID corresponds to a team within the organization.<br> <b>Maximum items</b>: 4 team IDs can be specified.<br>… */
		team_ids?: Array<number>;
		/** Base64 encoded image used as the command icon. This icon will be displayed next to the command in the slash command picker and can help users visually identify the command.<br> <b>Format</b>: Base64 data, optionally as a data URI (<code>data:&lt;mime&gt;;base64,...</code>).<br> <b>Maximum… */
		image?: string;
		/** Maximum number of autocomplete suggestions that can be selected by the user when the command is typed.<br> <br><b>Maximum value</b>: 5 suggestions */
		max_suggestions?: number;
	};
	'commands.deleteHandler': {
		/** Name of the slash command handler.<br> <b>Allowed value</b>: <ul> <li><code>suggestion_handler</code>: The handler that generates autocomplete suggestions as users type the command.</li> </ul> <b>Note</b>: Only the <code>suggestion_handler</code> can be deleted. The… */
		command_handler_type: ZohoCliqSlashcommandsCOMMANDHANDLERTYPERegexInput;
		/** Unique numeric identifier of the slash command. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#SLASH_COMMAND_ID" target="_blank">SLASH_COMMAND_ID</a> in the Glossary page. */
		slash_command_id: ZohoCliqSlashcommandsLongidRegexInput;
	};
	'commands.deletingExtension': {
		/** Unique numeric identifier of the slash command. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#SLASH_COMMAND_ID" target="_blank">SLASH_COMMAND_ID</a> in the Glossary page. */
		slash_command_id: ZohoCliqSlashcommandsLongidRegexInput;
	};
	'commands.editingExtension': {
		/** Unique numeric identifier of the slash command. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#SLASH_COMMAND_ID" target="_blank">SLASH_COMMAND_ID</a> in the Glossary page. */
		slash_command_id: ZohoCliqSlashcommandsLongidRegexInput;
		/** Updated server URL where Cliq will forward handler events. Applicable only for <b>Webhook commands</b>.<br> This field can be updated independently to redirect the command to a new endpoint without any other changes.<br> <b>Maximum length</b>: 225 characters. */
		execution_url?: string;
		/** Updated name of the slash command. This is the text users type after "/" to invoke the command. Must be unique within the command's scope.<br> <b>Maximum length</b>: 30 characters<br> <b>Allowed characters</b>: lowercase letters, numbers, and underscores only. No spaces or special characters… */
		name?: string;
		/** Updated hint shown in the slash command picker to help users understand the command's purpose. Should be concise and descriptive.<br> <b>Maximum length</b>: 128 characters */
		hint?: string;
		/** Updated detailed description of the slash command's functionality. This can provide more in-depth information than the hint and may be shown in command documentation or tooltips.<br> <b>Maximum length</b>: 300 characters */
		description?: string;
		/** Updated options map. Options are additional properties which can alter the output of a /command based on the user's requirements.<br> <b>Maximum size</b>: 5 key-value pairs.<br> <ul> <li><b>Key</b>: Option name - identifies the option (e.g. <code>location</code>, <code>unit</code>).</li>… */
		options?: Record<string, string>;
		/** Updated access scope of the slash command. Determines who can see and use the command.<br> <b>Allowed values</b>:<br> <ul> <li><code>organization</code>: Command is available to all users in the organization.</li> <li><code>team</code>: Command is restricted to specific teams. Requires <a… */
		scope?: 'organization' | 'team' | 'personal';
		/** Updated list of <a href="/cliq/help/restapi/v3/glossary/#TEAM_ID" target="_blank">team_ids</a> that are allowed to access the command when <code>scope</code> is set to <code>team</code>. Each ID corresponds to a team within the organization.<br> <b>Maximum items</b>: 4 team IDs can be… */
		team_ids?: Array<number>;
		/** Updated base64 encoded image used as the command icon. This icon will be displayed next to the command in the slash command picker.<br> <b>Maximum length</b>: <code>3000000</code> characters<br> <b>Format</b>: Base64 data, optionally as a data URI (<code>data:&lt;mime&gt;;base64,...</code>).<br>… */
		image?: string;
		/** Updated maximum number of autocomplete suggestions that can be selected by the user when the command is typed.<br> <b>Maximum value</b>: 5 suggestions */
		max_suggestions?: number;
	};
	'commands.get': {
		/** Unique numeric identifier of the slash command. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#SLASH_COMMAND_ID" target="_blank">SLASH_COMMAND_ID</a> in the Glossary page. */
		slash_command_id: ZohoCliqSlashcommandsLongidRegexInput;
	};
	'commands.getDetailsSpecificComm': {
		/** Type of the handler to retrieve.<br> <b>Allowed values</b>: <ul> <li><code>execution_handler</code>: The main handler that executes when the command is invoked.</li> <li><code>suggestion_handler</code>: The handler that generates autocomplete suggestions as users type the command.</li> </ul> */
		command_handler_type: ZohoCliqSlashcommandsCOMMANDHANDLERTYPERegexInput;
		/** Unique numeric identifier of the slash command.<br> To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#SLASH_COMMAND_ID" target="_blank">SLASH_COMMAND_ID</a> in the Glossary page.' */
		slash_command_id: ZohoCliqSlashcommandsLongidRegexInput;
	};
	'commands.getList': {
		/** Sync token to fetch only commands that have changed since the last request. This token is returned in the <code>sync_token</code> field of the API response and can be used for incremental synchronization.<br> <b>Maximum length</b>: <code>100</code> characters */
		sync_token?: string;
		/** Maximum number of commands to return in the response. This can be used to control pagination and manage response size.<br> <b>Minimum</b>: <code>1</code> */
		limit?: number;
		/** Pagination token to retrieve the next page of results. This token is returned in the <code>next_token</code> field of the API response when there are more results available beyond the current page.<br> <b>Maximum length</b>: <code>100</code> characters */
		next_token?: string;
	};
	'commands.listSlashHandlerExecutions': {
		/** Unique numeric identifier of the slash command. */
		slash_command_id: string;
		/** Type of the slash command handler. Accepted values: <code>execution_handler</code>, <code>suggestion_handler</code>. */
		command_handler_type: 'execution_handler' | 'suggestion_handler';
		/** Start time (epoch milliseconds) to filter execution records. */
		from_time?: number;
		/** End time (epoch milliseconds) to filter execution records. */
		to_time?: number;
	};
	'commands.updateHandler': {
		/** Type of the handler to update.<br> <b>Allowed values</b>: <ul> <li><code>execution_handler</code>: The main handler that executes when the command is invoked.</li> <li><code>suggestion_handler</code>: The handler that generates autocomplete suggestions as users type the command.</li> </ul> */
		command_handler_type: ZohoCliqSlashcommandsCOMMANDHANDLERTYPERegexInput;
		/** Unique numeric identifier of the slash command. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#SLASH_COMMAND_ID" target="_blank">SLASH_COMMAND_ID</a> in the Glossary page. */
		slash_command_id: ZohoCliqSlashcommandsLongidRegexInput;
		/** Updated Deluge script source code for the handler.<br> <b>Maximum length</b>: <code>256000</code> characters<br> <b>Maximum size:</b> 250KB<br> <b>Note:</b> Applicable only for <b>Deluge commands</b>. */
		script?: string;
		/** Updated list of data attributes to forward to your server in the webhook payload.<br> <b>Note:</b> Applicable only for <b>Webhook commands</b>.<br> <b>Allowed values</b>: <code>attachments</code>, <code>chat</code>, <code>location</code>, <code>user</code>. Note: <code>attachments</code> is not… */
		permissions?: Array<'attachments' | 'chat' | 'location' | 'user'>;
	};
	'customEmail.createEmailConfig': {
		/** Display name of the custom email sender.<br> <b>Maximum length</b>: <code>100</code> */
		name: string;
		/** Custom sender email address.<br> <b>Maximum length</b>: <code>253</code><br> <b>Format</b>: <code>valid email address</code> */
		email_id: string;
		/** DKIM key size.<br> <b>Default</b>: <code>1024</code><br> <b>Allowed values</b> <ul> <li><code>1024</code>: Uses a 1024-bit DKIM key.</li> <li><code>2048</code>: Uses a 2048-bit DKIM key.</li> </ul> */
		dkim_key_size?: 1024 | 2048;
	};
	'customEmail.deleteEmailConfig': Record<string, never>;
	'customEmail.getEmailConfig': {
		/** Ensures a DKIM record exists for the specified key size. Has no effect when no custom email is configured. Omit the parameter to skip provisioning.<br> <b>Allowed values</b> <ul> <li><code>1024</code>: Uses a 1024-bit DKIM key.</li> <li><code>2048</code>: Uses a 2048-bit DKIM key.</li> </ul> */
		dkim_key_size?: 1024 | 2048;
	};
	'customEmail.updateEmailConfig': {
		/** New display name of the custom email sender. Required when you are not verifying DKIM or CNAME.<br> <b>Maximum length</b>: <code>100</code> */
		name?: string;
		/** Configured sender email address. Required with dkim_status or cname_status. It cannot be changed, so it must match the configured address.<br> <b>Maximum length</b>: <code>253</code> */
		email_id?: string;
		/** Set to <code>verified</code> to trigger DKIM verification.<br> <b>Maximum length</b>: <code>20</code> characters<br> <b>Allowed values</b> <ul> <li><code>verified</code>: Triggers verification of the DKIM record.</li> </ul> */
		dkim_status?: 'verified';
		/** Set to <code>verified</code> to trigger CNAME verification.<br> <b>Maximum length</b>: <code>20</code> characters<br> <b>Allowed values</b> <ul> <li><code>verified</code>: Triggers verification of the CNAME record.</li> </ul> */
		cname_status?: 'verified';
		/** DKIM key size to verify. Used with dkim_status.<br> <b>Default</b>: <code>1024</code><br> <b>Allowed values</b> <ul> <li><code>1024</code>: Uses a 1024-bit DKIM key.</li> <li><code>2048</code>: Uses a 2048-bit DKIM key.</li> </ul> */
		dkim_key_size?: 1024 | 2048;
	};
	'datastores.addFields': {
		/** Unique numeric identifier of the datastore.<br> To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#DATASTORE_ID" target="_blank">DATASTORE_ID</a> in the Glossary page. */
		datastore_id: ZohoCliqDatastoresLongidRegexInput;
		/** <ul> <li>List of new fields to add to the datastore.</li> <li>Each field must have a unique_name, name, and type. The new fields will be appended to the existing schema and can be used in subsequent record operations.</li> <li><b>Maximum of 10 fields</b> can be added in a single request.</li> </ul> */
		fields: Array<{
			/** Unique name of the field.<br> Accepts lowercase letters, numbers, and underscores only, and must start with a letter. This is used in API endpoints to reference the field.<br> <b>Maximum length</b>: 20 characters. */
			unique_name: string;
			/** Display name of the field.<br> Can contain letters, numbers, and spaces. This is used for display purposes in the UI.<br> <b>Maximum length</b>: 20 characters. */
			name: string;
			/** Data type of the field.<br> <b>Maximum length</b>: <code>50</code> characters<br> Determines the kind of data that can be stored in this field and the operations that can be performed on it.<br> Allowed values: <ul> <li><b>boolean</b>: Stores true/false values.</li> <li><b>number</b>: Stores… */
			type:
				| 'boolean'
				| 'number'
				| 'limited-text'
				| 'encrypted-text'
				| 'large-text';
			/** Indicates whether this field is mandatory for each record. If true, a value must be provided for this field when creating or updating records.<br> <b>Maximum length</b>: 10 characters. */
			mandatory?: boolean;
			/** Indicates whether this field's value should be masked (e.g., for sensitive information).<br> <b>Note</b>: Masking is not supported for <b>encrypted-text</b> fields. Encrypted fields are already stored in protected form and cannot be additionally masked.<br> <b>Maximum length</b>: 10 characters. */
			masked?: boolean;
			/** Default value for the field when creating new records. Must be a string representation of a value compatible with the field's data type. For example, "true" for boolean, "123" for number, etc.<br> <b>Maximum length</b>: 100 characters. */
			default_value?: string;
		}>;
	};
	'datastores.creatingForOrg': {
		/** Datastore unique name.<br> Accepts lowercase letters, numbers, and underscores only, and must start with a letter. This is used in API endpoints and should be unique across datastores.<br> <b>Maximum length</b>: 20 characters. */
		unique_name: string;
		/** Datastore display name.<br> Can contain letters, numbers, and spaces. This is used for display purposes in the UI and can be non-unique.<br> <b>Maximum length</b>: 20 characters. */
		name: string;
		/** Datastore description.<br> A brief description about the datastore's purpose or contents.<br> <b>Maximum length</b>: 250 characters. */
		description: string;
		/** List of field definitions for the datastore schema.<br> Each field defines a column in the datastore with specific attributes and constraints.<br> A datastore can have a maximum of 20 fields including the default record ID field.<br> */
		fields: Array<{
			/** Unique name of the field.<br> Accepts lowercase letters, numbers, and underscores only, and must start with a letter. This is used in API endpoints to reference the field.<br> <b>Maximum length</b>: 20 characters. */
			unique_name: string;
			/** Display name of the field.<br> Can contain letters, numbers, and spaces. This is used for display purposes in the UI.<br> <b>Maximum length</b>: 20 characters. */
			name: string;
			/** Data type of the field.<br> <b>Maximum length</b>: <code>50</code> characters<br> Determines the kind of data that can be stored in this field and the operations that can be performed on it.<br> Allowed values: <ul> <li><b>boolean</b>: Stores true/false values.</li> <li><b>number</b>: Stores… */
			type:
				| 'boolean'
				| 'number'
				| 'limited-text'
				| 'encrypted-text'
				| 'large-text';
			/** Indicates whether this field is mandatory for each record. If true, a value must be provided for this field when creating or updating records.<br> <b>Maximum length</b>: 10 characters. */
			mandatory?: boolean;
			/** Indicates whether this field's value should be masked (e.g., for sensitive information).<br> <b>Note</b>: Masking is not supported for <b>encrypted-text</b> fields. Encrypted fields are already stored in protected form and cannot be additionally masked.<br> <b>Maximum length</b>: 10 characters. */
			masked?: boolean;
			/** Default value for the field when creating new records. Must be a string representation of a value compatible with the field's data type. For example, "true" for boolean, "123" for number, etc.<br> <b>Maximum length</b>: 100 characters. */
			default_value?: string;
		}>;
		/** Defines unique key constraints for the datastore. Each constraint is an array of field <code>unique_name</code> values that must be collectively unique across all records.<br> <b>Minimum items</b>: <code>1</code><br> <b>Maximum items</b>: <code>4</code><br> <ul> <li>A maximum of <b>4</b> unique… */
		unique_keys?: Array<Array<string>>;
	};
	'datastores.delete': {
		/** Unique numeric identifier of the datastore. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#LONG_ID" target="_blank">LONG_ID</a> in the Glossary page. */
		datastore_id: ZohoCliqDatastoresLongidRegexInput;
	};
	'datastores.deleteFields': {
		/** Unique numeric identifier of the datastore.<br> To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#DATASTORE_ID" target="_blank">DATASTORE_ID</a> in the Glossary page. */
		datastore_id: ZohoCliqDatastoresLongidRegexInput;
		/** Comma-separated list of field IDs to delete.<br> <b>Maximum length</b>: <code>500</code> characters<br> <b>Maximum items</b>: <code>10</code><br> To retrieve field IDs, use the Get Datastore Details API and refer to the <code>id</code> attribute of each field in the response. <br><b>Maximum… */
		ids: string;
	};
	'datastores.deleteRecordInStorage': {
		/** Unique name of the datastore. To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#DATABASE_UNIQUE_NAME" target="_blank">DATABASE_UNIQUE_NAME</a> in the Glossary page. */
		datastore_unique_name: string;
		/** Unique numeric identifier of the record to delete.<br> To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#RECORD_ID" target="_blank">RECORD_ID</a> in the Glossary page. */
		record_id: ZohoCliqDatastoresLongidRegexInput;
		/** Unique key of the extension that the datastore belongs to. Required if the datastore is owned by an extension.<br> To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_KEY" target="_blank">EXTENSION_KEY</a> in the Glossary page.<br> <b>Maximum length</b>:… */
		extension_key?: string;
	};
	'datastores.deleteRecordsGivenIdsIn': {
		/** Unique name of the datastore. To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#DATABASE_UNIQUE_NAME" target="_blank">DATABASE_UNIQUE_NAME</a> in the Glossary page. */
		datastore_unique_name: string;
		/** Expression to select records for bulk deletion. Use field <code>unique_name</code>s as keys. Supported comparison operators: <code>=</code>, <code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&gt;=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>like</code>, <code>not like</code>,… */
		criteria?: string;
		/** IDs of the records to be deleted, as a comma-separated list in one string, for example <code>a,b</code>.<br> <b>Maximum length</b>: <code>2500</code> characters<br> <b>Maximum items</b>: <code>100</code> */
		ids?: string;
		/** Encrypted app ID<br> <b>Maximum length</b>: <code>250</code> characters */
		extension_key?: string;
	};
	'datastores.edit': {
		/** Unique numeric identifier of the datastore. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#LONG_ID" target="_blank">LONG_ID</a> in the Glossary page. */
		datastore_id: ZohoCliqDatastoresLongidRegexInput;
		/** Updated datastore unique name.<br> Accepts lowercase letters, numbers, and underscores only, and must start with a letter. This is used in API endpoints and should be unique across datastores.<br> <b>Maximum length</b>: 20 characters. */
		unique_name?: string;
		/** Updated datastore display name.<br> Can contain letters, numbers, and spaces. This is used for display purposes in the UI and can be non-unique.<br> <b>Maximum length</b>: 20 characters. */
		name?: string;
		/** Updated datastore description.<br> A brief description about the datastore's purpose or contents.<br> <b>Maximum length</b>: 250 characters. */
		description?: string;
		/** Updated unique key constraints for the datastore. Replaces the existing set of constraints entirely.<br> <b>Minimum items</b>: <code>1</code><br> <b>Maximum items</b>: <code>4</code><br> <ul> <li>A maximum of <b>4</b> unique key constraints can be defined per datastore.</li> <li>Each constraint… */
		unique_keys?: Array<Array<string>>;
	};
	'datastores.editFields': {
		/** Unique numeric identifier of the datastore.<br> To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#DATASTORE_ID" target="_blank">DATASTORE_ID</a> in the Glossary page. */
		datastore_id: ZohoCliqDatastoresLongidRegexInput;
		/** <ul> <li>List of existing fields to edit in the datastore schema.</li> <li>Each field must be identified by its numeric ID and can have its name, mandatory status, masked status, and default value updated. The field type cannot be changed.</li> <li><b>Maximum of 10 fields</b> can be edited in a… */
		fields: Array<{
			/** Unique identifier of the field to be edited. This is assigned by the system when the field is created and cannot be changed. */
			id: string;
			/** Unique name of the field.<br> Accepts lowercase letters, numbers, and underscores only, and must start with a letter. This is used in API endpoints to reference the field.<br> <b>Maximum length</b>: 20 characters. */
			unique_name?: string;
			/** Display name of the field.<br> Can contain letters, numbers, and spaces. This is used for display purposes in the UI.<br> <b>Maximum length</b>: 20 characters. */
			name?: string;
			/** Indicates whether this field is mandatory for each record. If true, a value must be provided for this field when creating or updating records.<br> <b>Maximum length</b>: 10 characters. */
			mandatory?: boolean;
			/** Indicates whether this field's value should be masked (e.g., for sensitive information).<br> <b>Note</b>: Masking is not supported for <b>encrypted-text</b> fields. Encrypted fields are already stored in protected form and cannot be additionally masked.<br> <b>Maximum length</b>: 10 characters. */
			masked?: boolean;
			/** Default value for the field when creating new records. Must be a string representation of a value compatible with the field's data type. For example, "true" for boolean, "123" for number, etc.<br> <b>Maximum length</b>: 100 characters. */
			default_value?: string;
		}>;
	};
	'datastores.exportRecords': {
		/** Unique numeric identifier of the datastore. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#LONG_ID" target="_blank">LONG_ID</a> in the Glossary page. */
		datastore_id: ZohoCliqDatastoresLongidRegexInput;
		/** Format of the exported file.<br> <ul> <li><b>csv</b>: Comma-separated values format, suitable for spreadsheets and data analysis tools.</li> <li><b>xlsx</b>: Microsoft Excel format, supports multiple sheets, formatting, and larger data volumes.</li> <li><b>pdf</b>: Portable Document Format,… */
		file_type: 'csv' | 'xlsx' | 'pdf';
		/** Indicates whether the exported file should be protected with a password. If true, the <code>password</code> field must be provided to specify the password to use for protecting the file. */
		password_protected: boolean;
		/** Password to protect the exported file. This field is required if <code>password_protected</code> is true.<br> Must be between 8 and 20 characters in length and should include a mix of letters, numbers, and special characters for better security. <br><b>Minimum length</b>: 8 characters<br>… */
		password?: string;
	};
	'datastores.get': {
		/** Unique numeric identifier of the datastore. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#LONG_ID" target="_blank">LONG_ID</a> in the Glossary page. */
		datastore_id: ZohoCliqDatastoresLongidRegexInput;
	};
	'datastores.getList': {
		/** Return datastores modified after the given sync token. The sync token is returned in the response when fetching the list of datastores, and can be used to retrieve only datastores that were created or updated after that request.<br> <b>Maximum length</b>: <code>100</code> characters */
		sync_token?: string;
		/** Maximum number of datastores to return in the response. Default is 20, maximum allowed value is 100.<br> <b>Minimum</b>: <code>1</code> */
		limit?: number;
		/** Token to retrieve the next page of results. This is returned in the response when the number of datastores exceeds the specified limit. To fetch the next page, include this token in the request.<br> <b>Maximum length</b>: <code>100</code> characters */
		next_token?: string;
	};
	'datastores.getRecord': {
		/** Unique name of the datastore. To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#DATABASE_UNIQUE_NAME" target="_blank">DATABASE_UNIQUE_NAME</a> in the Glossary page. */
		datastore_unique_name: string;
		/** Unique numeric identifier of the record to retrieve.<br> To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#RECORD_ID" target="_blank">RECORD_ID</a> in the Glossary page. */
		record_id: ZohoCliqDatastoresLongidRegexInput;
		/** Unique key of the extension that the datastore belongs to. Required if the datastore is owned by an extension.<br> To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_KEY" target="_blank">EXTENSION_KEY</a> in the Glossary page.<br> <b>Maximum length</b>:… */
		extension_key?: string;
	};
	'datastores.getRecords': {
		/** Unique name of the datastore.<br> To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#DATABASE_UNIQUE_NAME" target="_blank">DATABASE_UNIQUE_NAME</a> in the Glossary page. */
		datastore_unique_name: string;
		/** Expression to filter records. Use field <code>unique_name</code>s as keys. Wrap each condition in parentheses and combine with <code>&&</code> / <code>||</code>.<br> Example: <code>(empname=John) && (isactive=true)</code> <br> <b>Maximum length</b>: <code>500</code> characters<br>… */
		criteria?: string;
		/** Maximum number of records to return.<br> <b>Default</b>: 50<br> <b>Maximum</b>: 100<br> */
		limit?: number;
		/** Comma-separated list of fields to sort by, with optional sort direction (asc or desc).<br> <b>Maximum items</b>: <code>5</code><br> If sort direction is not specified, ascending order is used by default.<br> Example: <code>empname desc, empid asc</code><br> <b>Example syntax</b>: +timestamp… */
		order_by?: string;
		/** Token to retrieve records modified before a certain point in time. This is useful for incremental synchronization. The token value should be the <code>sync_token</code> returned in a previous response, which encodes a timestamp. Records modified before that timestamp will be returned.<br>… */
		sync_token?: string;
		/** Token to retrieve records modified after a certain point in time. This is useful for incremental synchronization. The token value should be the <code>sync_token</code> returned in a previous response, which encodes a timestamp. Records modified after that timestamp will be returned.<br>… */
		next_token?: string;
		/** Unique key of the extension that the datastore belongs to. Required if the datastore is owned by an extension. To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_KEY" target="_blank">EXTENSION_KEY</a> in the Glossary page.<br> <b>Maximum length</b>:… */
		extension_key?: string;
	};
	'datastores.insertRecordInStorage': {
		/** Unique name of the datastore. To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#DATABASE_UNIQUE_NAME" target="_blank">DATABASE_UNIQUE_NAME</a> in the Glossary page. */
		datastore_unique_name: string;
		/** Encrypted app ID. Required if the target datastore is owned by an extension.<br> <b>Maximum length</b>: <code>250</code> characters */
		extension_key?: string;
		/** Key-value pairs representing field data for the new record.<br> Keys must match the <code>unique_name</code> of fields defined in the datastore schema. Values must conform to the field type (e.g. string, number, boolean) and respect the datastore's constraints.<br> <br> <b>Datastore… */
		values: Record<string, ZohoCliqJsonValue>;
	};
	'datastores.updateRecordInStorage': {
		/** Unique name of the datastore. To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#DATABASE_UNIQUE_NAME" target="_blank">DATABASE_UNIQUE_NAME</a> in the Glossary page. */
		datastore_unique_name: string;
		/** Unique numeric identifier of the record to update.<br> To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#RECORD_ID" target="_blank">RECORD_ID</a> in the Glossary page. */
		record_id: ZohoCliqDatastoresLongidRegexInput;
		/** Unique key of the extension that the datastore belongs to. Required if the datastore is owned by an extension.<br> To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_KEY" target="_blank">EXTENSION_KEY</a> in the Glossary page.<br> <b>Maximum length</b>:… */
		extension_key?: string;
		/** Key-value pairs of field unique_name and the new value to update.<br> */
		values: Record<string, ZohoCliqJsonValue>;
	};
	'datastores.updateRecordsInStorage': {
		/** Unique name of the datastore.<br> To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#DATABASE_UNIQUE_NAME" target="_blank">DATABASE_UNIQUE_NAME</a> in the Glossary page.' */
		datastore_unique_name: string;
		/** Unique key of the extension that the datastore belongs to. Required if the datastore is owned by an extension. To learn how to retrieve this, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_KEY" target="_blank">EXTENSION_KEY</a> in the Glossary<br> <b>Maximum length</b>: <code>250</code>… */
		extension_key?: string;
		/** Key-value pairs of field unique_name and the new value to update.<br> */
		values: Record<string, ZohoCliqJsonValue>;
		/** Expression to select records for bulk update. Use field <code>unique_name</code>s as keys. Supported comparison operators: <code>=</code>, <code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&gt;=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>like</code>, <code>not like</code>,… */
		criteria: string;
	};
	'doNotDisturb.getDndPreferences': {
		/** Comma-separated preference keys to fetch (e.g. schedule). */
		keys?: string;
	};
	'doNotDisturb.updateDndPreferences': {
		/** Time range for quiet hours in <code>HH:mm-HH:mm</code> format, on a 24-hour clock. For example, "18:00-09:00" means DND is active from 6 PM to 9 AM the next day. */
		quiet_hours?: string;
		/** Comma-separated list of days when DND is active.<br> <b>Maximum length</b>: <code>80</code> characters<br> <b>Maximum items</b>: <code>8</code><br> <b>Allowed values</b>: <ul> <li>sunday</li> <li>monday</li> <li>tuesday</li> <li>wednesday</li> <li>thursday</li> <li>friday</li> <li>saturday</li>… */
		quiet_days?: string;
	};
	'domains.createCustom': {
		/** Domain name (FQDN) to add. The CNAME must be configured with the parent certificate domain beforehand.<br> <b>Maximum length</b>: <code>253</code><br> <b>Format</b>: <code>valid domain name</code> */
		url: string;
	};
	'domains.deleteCustom': Record<string, never>;
	'domains.getCustom': Record<string, never>;
	'domains.updateCustom': {
		/** Activate or deactivate the custom domain.<br> <b>Allowed values</b> <ul> <li><code>active</code>: The domain is verified and in use.</li> <li><code>inactive</code>: The domain is added but not verified, or it has been deactivated.</li> </ul> */
		status: 'active' | 'inactive';
		/** IAM verification type of the custom domain, used when you activate it.<br> <b>Allowed values</b> <ul> <li><code>txt</code>: Verifies the domain with a TXT record.</li> <li><code>cname</code>: Verifies the domain with a CNAME record.</li> </ul> */
		verification_type?: 'txt' | 'cname';
	};
	'extensions.addOrUpdateProper': {
		/** Unique numeric identifier for the installed Extension (Application) in Cliq. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_ID" target="_blank">EXTENSION_ID</a> in the Glossary page. */
		extension_id: ZohoCliqExtensionsLongidRegexInput;
		/** Encrypted identifier for the Extension (Application). Generated when the extension is registered on the Cliq Developer Platform. Used as an authentication credential for all Extension API requests. Refer to <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_KEY" target="_blank">EXTENSION_KEY</a>… */
		extension_key: string;
		/** Map of extension property keys to values. */
		properties: {
			api_key?: string;
		};
	};
	'extensions.createHandler': {
		/** Unique numeric identifier for the installed Extension (Application) in Cliq. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_ID" target="_blank">EXTENSION_ID</a> in the Glossary page. */
		extension_id: ZohoCliqExtensionsLongidRegexInput;
		/** Type of the handler to create. */
		type: string;
		/** Deluge source code for the handler.<br> <b>Maximum length</b>: <code>256000</code> characters */
		script: string;
	};
	'extensions.deleteHandler': {
		/** Type of the extension lifecycle handler. Accepted values: <code>installation_handler</code>, <code>uninstallation_handler</code>, <code>upgrade_handler</code>. */
		extension_handler_type: ZohoCliqExtensionsExtensionExeHandlerNamesRegexInput;
		/** Unique numeric identifier for the installed Extension (Application) in Cliq. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_ID" target="_blank">EXTENSION_ID</a> in the Glossary page. */
		extension_id: ZohoCliqExtensionsLongidRegexInput;
	};
	'extensions.deleteProperty': {
		/** Unique numeric identifier for the installed Extension (Application) in Cliq. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_ID" target="_blank">EXTENSION_ID</a> in the Glossary page. */
		extension_id: ZohoCliqExtensionsLongidRegexInput;
		/** The string key uniquely identifying a single extension property to delete. Must match the pattern <code>([a-z_]+)</code>, max 30 characters. To learn more, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_PROPERTY_KEY_NAME" target="_blank">EXTENSION_PROPERTY_KEY_NAME</a> in the Glossary page. */
		extension_property_key_name: ZohoCliqExtensionsSmallalphawithsplRegexInput;
		/** Encrypted identifier for the Extension (Application). Generated when the extension is registered on the Cliq Developer Platform. Used as an authentication credential for all Extension API requests. Refer to <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_KEY" target="_blank">EXTENSION_KEY</a>… */
		extension_key: string;
	};
	'extensions.getHandler': {
		/** Type of the extension lifecycle handler. Accepted values: <code>installation_handler</code>, <code>uninstallation_handler</code>, <code>upgrade_handler</code>. */
		extension_handler_type: ZohoCliqExtensionsExtensionExeHandlerNamesRegexInput;
		/** Unique numeric identifier for the installed Extension (Application) in Cliq. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_ID" target="_blank">EXTENSION_ID</a> in the Glossary page. */
		extension_id: ZohoCliqExtensionsLongidRegexInput;
	};
	'extensions.getProperties': {
		/** Unique numeric identifier for the installed Extension (Application) in Cliq. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_ID" target="_blank">EXTENSION_ID</a> in the Glossary page. */
		extension_id: ZohoCliqExtensionsLongidRegexInput;
		/** Comma-separated list of property key names to retrieve. Each key must match the pattern <code>([a-z_]+)</code>, max 30 characters per key. Maximum 10 keys per request.<br> <b>Maximum length</b>: <code>1010</code> characters<br> <b>Maximum items</b>: <code>10</code> */
		keys: string;
		/** Encrypted identifier for the Extension (Application). Generated when the extension is registered on the Cliq Developer Platform. Used as an authentication credential for all Extension API requests. Refer to <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_KEY" target="_blank">EXTENSION_KEY</a>… */
		extension_key: string;
	};
	'extensions.getProperty': {
		/** Unique numeric identifier for the installed Extension (Application) in Cliq. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_ID" target="_blank">EXTENSION_ID</a> in the Glossary page. */
		extension_id: ZohoCliqExtensionsLongidRegexInput;
		/** The string key uniquely identifying a single extension property. Must match the pattern <code>([a-z_]+)</code>, max 30 characters. To learn more, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_PROPERTY_KEY_NAME" target="_blank">EXTENSION_PROPERTY_KEY_NAME</a> in the Glossary page. */
		extension_property_key_name: ZohoCliqExtensionsSmallalphawithsplRegexInput;
		/** Encrypted identifier for the Extension (Application). Generated when the extension is registered on the Cliq Developer Platform. Used as an authentication credential for all Extension API requests. Refer to <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_KEY" target="_blank">EXTENSION_KEY</a>… */
		extension_key: string;
	};
	'extensions.install': {
		/** Unique numeric identifier for the installed Extension (Application) in Cliq. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_ID" target="_blank">EXTENSION_ID</a> in the Glossary page. */
		extension_id: ZohoCliqExtensionsLongidRegexInput;
		/** Encrypted identifier for the Extension (Application). Generated when the extension is registered on the Cliq Developer Platform. Used as an authentication credential for all Extension API requests. Refer to <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_KEY" target="_blank">EXTENSION_KEY</a>… */
		extension_key: string;
		/** Installlation scope for the extension.<br> <b>Allowable values</b>:<br> <ul> <li><code>organization</code>: Extension will be available to all users within the organization. Requires admin consent.</li> <li><code>team</code>: Extension will be available only to users within specified teams.… */
		scope: 'organization' | 'team';
		/** List of <a href="/cliq/help/restapi/v3/glossary/#TEAM_ID" target="_blank">team_ids</a> to which the extension should be installed. Required if scope is set to <code>team</code>. Maximum of 4 team IDs allowed. */
		team_ids?: Array<number>;
	};
	'extensions.listHandlerExecutions': {
		/** Type of the extension lifecycle handler. Accepted values: <code>installation_handler</code>, <code>uninstallation_handler</code>, <code>upgrade_handler</code>. */
		extension_handler_type: ZohoCliqExtensionsExtensionExeHandlerNamesRegexInput;
		/** Unique numeric identifier for the installed Extension (Application) in Cliq. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_ID" target="_blank">EXTENSION_ID</a> in the Glossary page. */
		extension_id: ZohoCliqExtensionsLongidRegexInput;
		/** End time (epoch ms) to filter execution records */
		to_time?: number;
		/** Start time (epoch ms) to filter execution records */
		from_time?: number;
	};
	'extensions.update': {
		/** Encrypted identifier for the Extension (Application). Generated when the extension is registered on the Cliq Developer Platform. Used as an authentication credential for all Extension API requests. Refer to <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_KEY" target="_blank">EXTENSION_KEY</a>… */
		extension_key: string;
		/** Unique numeric identifier for the installed Extension (Application) in Cliq. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_ID" target="_blank">EXTENSION_ID</a> in the Glossary page. */
		extension_id: ZohoCliqExtensionsLongidRegexInput;
		/** Upgrade scope for the extension. */
		scope: 'organization' | 'team';
	};
	'extensions.updateHandler': {
		/** Type of the extension lifecycle handler. Accepted values: <code>installation_handler</code>, <code>uninstallation_handler</code>, <code>upgrade_handler</code>. */
		extension_handler_type: ZohoCliqExtensionsExtensionExeHandlerNamesRegexInput;
		/** Unique numeric identifier for the installed Extension (Application) in Cliq. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#EXTENSION_ID" target="_blank">EXTENSION_ID</a> in the Glossary page. */
		extension_id: ZohoCliqExtensionsLongidRegexInput;
		body: ZohoCliqExtensionsV3ExehandlerEditInput;
	};
	'folders.createPinCategory': {
		/** Display title of the chat folder.<br> <b>Maximum length</b>: <code>255</code> characters */
		title: string;
		/** Emoji or zomoji symbol for the folder.<br> <b>Maximum length</b>: <code>50</code> characters<br> Send an empty string to create the folder without a symbol. */
		symbol?: string;
		/** Optional list of chat IDs to pin within the folder.<br> <b>Maximum chat IDs:</b> 100.<br> If provided, these chats will be pinned in the order specified. Otherwise, the folder will be created empty. */
		chat_ids?: Array<string>;
		/** Numeric ID (digits only) of the chat folder above which the new folder should be placed. For positioning only. This must be a chat folder (category) ID, and a folder cannot be pinned above the default folder. */
		pin_above?: string;
	};
	'folders.deletePinCategory': {
		/** Unique ID of the chat folder to delete. You can obtain this ID from the <a href="/cliq/help/restapi/v3/mypins/#retrieve-chat-folders" target="_blank">Retrieve Chat Folders API</a>, where <code>category_id</code> represents the ID of the chat folder. */
		category_id: string;
		/** Determines whether to unpin all chats within the folder instead of moving them to the default folder i.e., <b>My Pins</b> section. <br><b>Allowed values:</b><br> <ul> <li><code>true</code>: Unpin all chats within the folder instead of moving them to the default folder.</li>… */
		unpin_all?: boolean;
	};
	'folders.getPinCategories': {
		/** Comma-separated list of additional fields to include for each pinned chat, sent as a single string with values joined by commas (for example, <code>chats,recipients_summary</code>). By default, only basic details are returned for pinned chats, but you can specify additional fields as needed.<br>… */
		include_fields?: string;
	};
	'folders.pinChat': {
		/** Unique ID of the chat to pin. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** Unique ID of the chat folder to pin the chat under. If omitted, the chat will be pinned under <b>My Pins</b> section (default folder).<br><br> To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/mypins/#retrieve-chat-folders" target="_blank">Retrieve Chat Folders API</a>, where… */
		category_id?: string;
	};
	'folders.removeChatsAcrossCategories': {
		/** Comma-separated list of chat IDs to unpin from all folders. For each provided chat ID, the chat will be removed from every folder it is currently pinned in.<br> <b>Maximum length</b>: <code>2524</code> characters<br> <b>Maximum items</b>: <code>25</code> */
		chat_ids: string;
	};
	'folders.unpinChat': {
		/** Unique ID of the chat to unpin. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
	};
	'folders.updatePinCategory': {
		/** Unique ID of the chat folder to update. You can obtain this ID from the <a href="/cliq/help/restapi/v3/mypins/#retrieve-chat-folders" target="_blank">Retrieve Chat Folders API</a>, where <code>category_id</code> represents the ID of the chat folder. */
		category_id: string;
		/** Update title of the chat folder.<br> <b>Maximum length:</b> 255 characters. */
		title?: string;
		/** Update emoji or zomoji symbol for the folder.<br> <b>Maximum length:</b> 50 characters.<br> Send an empty string to remove the symbol. */
		symbol?: string;
		/** Toggle the folder's expanded or collapsed state.<br> <b>Allowed values:</b><br> <ul> <li><code>expanded</code>: The folder is expanded to show its contents.</li> <li><code>collapsed</code>: The folder is collapsed to hide its contents.</li> </ul> */
		state?: 'expanded' | 'collapsed';
		/** Unique ID of the chat to be reordered within the chat folder. */
		chat_id?: string;
		pin_above?: string;
		last_sync_time?: ZohoCliqJsonValue;
		/** <ul> <li>Array of chat IDs that should be present in the chat folder, with a <b>maximum of 100 chats</b>.</li> <li>The provided list completely replaces the existing chats in the folder.</li> <li>To add a new chat without removing existing ones, include both the existing and new chat IDs in the… */
		chat_ids?: Array<string>;
	};
	'functions.createHandler': {
		/** Unique numeric identifier of the function. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#FUNCTION_ID" target="_blank">FUNCTION_ID</a> in the Glossary page. */
		function_id: ZohoCliqFunctionsLongidRegexInput;
		/** Type of the function handler which determines the trigger for execution.<br> <b>Allowed values:</b> <ul> <li><b>button_handler</b> - Triggered by button clicks in messages.</li> <li><b>form_submit_handler</b> - Triggered by form submissions.</li> <li><b>form_change_handler</b> - Triggered by… */
		type:
			| 'button_handler'
			| 'form_submit_handler'
			| 'form_change_handler'
			| 'form_dynamic_select_handler'
			| 'form_view_handler'
			| 'widget_button_handler';
		/** Deluge script source code for the handler. Maximum size is 250KB. Only applicable for Deluge functions.<br> <b>Maximum length</b>: <code>256000</code> characters */
		script?: string;
		/** List of data attributes to include in the webhook payload when the handler fires. Only applicable for Webhook functions. Not all permissions are valid for every handler type - refer to the <a href="/cliq/help/restapi/v3/functions/#createFunctionHandler" target="_blank">Create a handler</a> table… */
		permissions?: Array<'chat' | 'message' | 'user'>;
	};
	'functions.createNew': {
		/** Unique name for the function.<br> <b>Maximum length</b>: 30 characters. */
		name: string;
		/** Description for the function.<br> <b>Maximum length</b>: 300 characters. */
		description: string;
		/** Type of the function which determines where it can be invoked from.<br> <b>Allowed values:</b> <ul> <li><b>button</b> - Triggered by button clicks in messages.</li> <li><b>form</b> - Triggered by form submissions and interactions.</li> <li><b>widget_button</b> - Triggered by button clicks inside… */
		function_type: 'button' | 'form' | 'widget_button';
		/** Execution type of the function.<br> <ul> <li><b>Deluge</b> (default) - Handler logic is written in Deluge and executed on Zoho's platform.</li> <li><b>webhook</b> - Cliq sends a POST request to your <code>execution_url</code> when the function is triggered. Provide <code>execution_url</code>… */
		execution_type?: 'deluge' | 'webhook';
		/** The URL that Cliq sends a POST request to when the function is triggered. Required when <code>execution_type</code> is <code>webhook</code>; requests for webhook functions without it are rejected.<br> <b>Maximum length</b>: 225 characters. */
		execution_url?: string;
	};
	'functions.deleteHandler': {
		/** Name of the function execution handler. For functions with multiple handlers, this parameter is required to specify which handler to delete. <br><b>Allowed values</b>: <ul> <li><code>button_handler</code>: Handler for button click events.</li> <li><code>form_submit_handler</code>: Handler for… */
		function_handler_type: ZohoCliqFunctionsFUNCTIONHANDLERTYPERegexInput;
		/** Unique numeric identifier of the function. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#FUNCTION_ID" target="_blank">FUNCTION_ID</a> in the Glossary page. */
		function_id: ZohoCliqFunctionsLongidRegexInput;
	};
	'functions.deleteSpecific': {
		/** Unique numeric identifier of the function. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#FUNCTION_ID" target="_blank">FUNCTION_ID</a> in the Glossary page. */
		function_id: ZohoCliqFunctionsLongidRegexInput;
	};
	'functions.getDetailsSpecificFunc': {
		/** Unique numeric identifier of the function. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#FUNCTION_ID" target="_blank">FUNCTION_ID</a> in the Glossary page. */
		function_id: ZohoCliqFunctionsLongidRegexInput;
	};
	'functions.getHandler': {
		/** Name of the function execution handler. For functions with multiple handlers, this parameter is required to specify which handler's details to retrieve. <br><b>Allowed values</b>: <ul> <li><code>button_handler</code>: Handler for button click events.</li> <li><code>form_submit_handler</code>:… */
		function_handler_type: ZohoCliqFunctionsFUNCTIONHANDLERTYPERegexInput;
		/** Unique numeric identifier of the function. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#FUNCTION_ID" target="_blank">FUNCTION_ID</a> in the Glossary page. */
		function_id: ZohoCliqFunctionsLongidRegexInput;
	};
	'functions.list': {
		/** Token for fetching the next page of results. Omit this parameter to retrieve the first page.<br> <b>Maximum length</b>: <code>100</code> characters */
		next_token?: string;
		/** Token for incremental synchronization. Provide the <code>sync_token</code> value from a previous response to retrieve only functions that were created or updated since that response was generated.<br> <b>Maximum length</b>: <code>100</code> characters */
		sync_token?: string;
		/** Maximum number of functions to return per page.<br> <b>Default</b>: 20<br> <b>Minimum</b>: <code>1</code><br> <b>Maximum</b>: 50 */
		limit?: number;
	};
	'functions.listHandlerExecutions': {
		/** Unique numeric identifier of the function. */
		function_id: string;
		/** Type of the function handler. Accepted values: <code>button_handler</code>, <code>form_submit_handler</code>, <code>form_change_handler</code>, <code>form_dynamic_select_handler</code>, <code>form_view_handler</code>, <code>widget_button_handler</code>. */
		function_handler_type:
			| 'button_handler'
			| 'form_submit_handler'
			| 'form_change_handler'
			| 'form_dynamic_select_handler'
			| 'form_view_handler'
			| 'widget_button_handler';
		/** Start time (epoch milliseconds) to filter execution records. */
		from_time?: number;
		/** End time (epoch milliseconds) to filter execution records. */
		to_time?: number;
	};
	'functions.updateExisting': {
		/** Unique numeric identifier of the function. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#FUNCTION_ID" target="_blank">FUNCTION_ID</a> in the Glossary page. */
		function_id: ZohoCliqFunctionsLongidRegexInput;
		/** Updated function name.<br> <b>Maximum length</b>: 30 characters. */
		name?: string;
		/** Updated function description.<br> <b>Maximum length</b>: 300 characters. */
		description?: string;
		/** Updated webhook execution URL for the function. Only applicable when the function's <code>execution_type</code> is <code>webhook</code>.<br> <b>Maximum length</b>: 225 characters. */
		execution_url?: string;
	};
	'functions.updateHandler': {
		/** Type of the function handler to update. Supported handler types are: <ul> <li><code>button_handler</code> - for button functions</li> <li><code>form_submit_handler</code> - for form functions, triggered on form submission</li> <li><code>form_change_handler</code> - for form functions, triggered… */
		function_handler_type: ZohoCliqFunctionsFUNCTIONHANDLERTYPERegexInput;
		/** Unique numeric identifier of the function. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#FUNCTION_ID" target="_blank">FUNCTION_ID</a> in the Glossary page. */
		function_id: ZohoCliqFunctionsLongidRegexInput;
		/** Updated Deluge script source code for the handler. Maximum size is 250KB. Only applicable for Deluge functions.<br> <b>Maximum length</b>: <code>256000</code> characters */
		script?: string;
		/** List of data attributes to include in the webhook payload. Only applicable for Webhook functions. Not all permissions are valid for every handler type - refer to the <a href="/cliq/help/restapi/v3/functions/#createFunctionHandler" target="_blank">Create a handler</a> table for availability.<br>… */
		permissions?: Array<'chat' | 'message' | 'user'>;
	};
	'keyboardShortcuts.deleteKeyboardShortcuts': {
		/** Basic navigation shortcuts to delete/reset. */
		basic?: Record<string, ZohoCliqKeyboardshortcutsOsShortcutInput>;
		/** Message composer shortcuts to delete/reset. */
		composer?: Record<string, ZohoCliqKeyboardshortcutsOsShortcutInput>;
		/** Message action shortcuts to delete/reset. */
		message_action?: Record<string, ZohoCliqKeyboardshortcutsOsShortcutInput>;
		/** Annotation tool shortcuts to delete/reset. */
		annotate?: Record<string, ZohoCliqKeyboardshortcutsOsShortcutInput>;
		/** Media call shortcuts to delete/reset. */
		media?: Record<string, ZohoCliqKeyboardshortcutsOsShortcutInput>;
		/** Network navigation shortcuts to delete/reset. */
		networks?: Record<string, ZohoCliqKeyboardshortcutsOsShortcutInput>;
		/** Custom shortcuts to delete. Provide the <code>id</code> of each chat or widget shortcut to remove. */
		custom?: Record<string, ZohoCliqJsonValue>;
		/** Specifies a bulk delete operation. Use <code>custom</code> to remove all custom shortcuts, or <code>default</code> to reset all default shortcuts to their system defaults. Omit this field to delete only the specific shortcuts provided in the payload. */
		type?: 'custom' | 'default';
	};
	'keyboardShortcuts.fetchKeyboardShortcuts': Record<string, never>;
	'keyboardShortcuts.updateKeyboardShortcuts': {
		/** Basic navigation shortcuts to update (e.g., interacting with elements, moving sections, moving focus). */
		basic?: Record<string, ZohoCliqKeyboardshortcutsOsShortcutInput>;
		/** Message composer shortcuts to update (e.g., bold, italic, underline). */
		composer?: Record<string, ZohoCliqKeyboardshortcutsOsShortcutInput>;
		/** Message action shortcuts to update (e.g., star message, add reaction, go to writing assistant). */
		message_action?: Record<string, ZohoCliqKeyboardshortcutsOsShortcutInput>;
		/** Annotation tool shortcuts to update (e.g., rectangle, add line, text). */
		annotate?: Record<string, ZohoCliqKeyboardshortcutsOsShortcutInput>;
		/** Media call shortcuts to update (e.g., mute/unmute, video on/off, temporary unmute). */
		media?: Record<string, ZohoCliqKeyboardshortcutsOsShortcutInput>;
		/** Network navigation shortcuts to update (e.g., navigate between networks). */
		networks?: Record<string, ZohoCliqKeyboardshortcutsOsShortcutInput>;
		/** Custom shortcuts to update. To update a custom shortcut, provide the complete details of the shortcut (including the new key mapping and associated chat/widget/snippet information). Partial updates are not supported for custom shortcuts. <b>Allowed custom shortcut types:</b> <ul>… */
		custom?: Record<string, ZohoCliqJsonValue>;
	};
	'mentions.list': {
		/** <ul> <li>Return mentions created after this epoch time (ms).</li> <li>By default, mentions from the last 30 days are returned.</li> <li>If both <code>from_time</code> and <code>to_time</code> are provided, the API will return mentions created within that time range.</li> </ul> <b>Example:</b>… */
		from_time?: number;
		/** <ul> <li>Return mentions created before this epoch time (ms).</li> <li>By default, mentions up to the current time are returned.</li> <li>If both <code>from_time</code> and <code>to_time</code> are provided, the API will return mentions created within that time range.</li> </ul> <b>Example:</b>… */
		to_time?: number;
		/** Maximum number of mentions to return in the response.<br> <ul> <li>Default value is 25 if not specified.</li> <li>Maximum allowed value is 100.</li> <li>If the total number of mentions exceeds this limit, a pagination token will be provided in the response to fetch the next set of results.</li>… */
		limit?: number;
		/** Pagination token to retrieve the next set of mentions when the total number exceeds the specified limit. This token is provided in the response when there are more mentions to fetch. */
		next_token?: string;
		/** Filter mentions by a specific chat ID.<br> To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chid?: string;
		/** Filter mentions by multiple chat IDs (comma-separated, maximum 5).<br> <b>Maximum items</b>: <code>5</code><br> Example: <code>chat_ids = CT_1207124854_60002085329,CT_17960055085329-T-12915799199</code><br> To learn how to retrieve these IDs, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID"… */
		chat_ids?: string;
		/** Filter mentions by sender user IDs (comma-separated, maximum 5).<br> <b>Maximum items</b>: <code>5</code><br> Example: <code>user_ids = 60040396507,60040376665</code><br> To learn how to retrieve these IDs, see <a href="/cliq/help/restapi/v3/glossary/#USER_ID" target="_blank">USER_ID</a> in the… */
		user_ids?: string;
		/** Filter results by activity type.<br> <ul> <li><code>mentions</code>: Returns messages where the user was mentioned.</li> <li><code>replies</code>: Returns messages where the user was replied to.</li> <li><code>all</code>: Returns both mentions and replies.</li> </ul> <b>Default</b>: mentions */
		type?: 'mentions' | 'replies' | 'all';
	};
	'messageActions.createNewMessageAction': {
		/** Defines how the message action executes its handler.<br> <ul> <li><code>deluge</code>: Handler logic runs on Zoho's platform via Deluge scripts. Default when omitted.</li> <li><code>webhook</code>: When the action is triggered, Cliq sends a POST request to your <code>execution_url</code>.</li> </ul> */
		execution_type?: 'deluge' | 'webhook';
		/** The URL that Zoho Cliq will POST handler events to when the message action is triggered.<br> <b>Required</b>.<br> <b>Maximum length</b>: 225 characters. */
		execution_url: string;
		/** Name of the message action. This is the text shown to users in the message action menu.<br> <b>Maximum length:</b> 30 characters. */
		name: string;
		/** Hint text displayed below the message action name in the menu to provide additional context to users.<br> <b>Maximum length:</b> 128 characters. */
		hint: string;
		/** Access level for the message action, determining its visibility and availability to users.<br> Allowed values are:<br> <ul> <li><code>organization</code>: Visible and accessible to all users within the organization.</li> <li><code>team</code>: Visible and accessible only to members of specified… */
		scope: 'organization' | 'team' | 'personal';
		/** List of <a href="/cliq/help/restapi/v3/glossary/#TEAM_ID" target="_blank">team_ids</a> that have access to the message action when <code>scope</code> is set to <code>team</code>. Each ID corresponds to a team within the organization.<br> <b>Maximum items:</b> 4 team IDs can be specified when… */
		team_ids?: Array<number>;
		/** Determines whether the message action can be applied to multiple messages at once. If set to <code>true</code>, users can select multiple messages and invoke the action on all selected messages simultaneously. If <code>false</code>, the action can only be applied to one message at a time. */
		multi_selectable?: boolean;
		/** Base64-encoded string representing a custom icon image for the message action. This icon is displayed in the message action menu alongside the action name. */
		image?: string;
		/** List of message types that the message action supports. This determines which types of messages the action can be applied to. Allowed values are:<br> <ul> <li><code>text</code>: The action can be applied to text messages.</li> <li><code>link</code>: The action can be applied to messages… */
		message_types: Array<'text' | 'link' | 'attachment'>;
	};
	'messageActions.deleteSpecificMessageActi': {
		/** Unique numeric identifier of the message action. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#MESSAGE_ACTION_ID" target="_blank">MESSAGE_ACTION_ID</a> in the Glossary page. */
		message_action_id: ZohoCliqMessageactionsLongidRegexInput;
	};
	'messageActions.getDetailsSpecificMess': {
		/** Unique numeric identifier of the message action. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#MESSAGE_ACTION_ID" target="_blank">MESSAGE_ACTION_ID</a> in the Glossary page. */
		message_action_id: ZohoCliqMessageactionsLongidRegexInput;
	};
	'messageActions.getMessageActionHandler': {
		/** Type of the message action handler. The only supported value is <code>execution_handler</code>, which is triggered when the message action is invoked. */
		handler_type: ZohoCliqMessageactionsHANDLERTYPERegexInput;
		/** Unique numeric identifier of the message action. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#MESSAGE_ACTION_ID" target="_blank">MESSAGE_ACTION_ID</a> in the Glossary page. */
		message_action_id: ZohoCliqMessageactionsLongidRegexInput;
	};
	'messageActions.listMessageActionHandlerExecutions': {
		/** Unique numeric identifier of the message action. */
		message_action_id: string;
		/** Type of the message action handler. Accepted values: <code>execution_handler</code>. */
		handler_type: 'execution_handler';
		/** Start time (epoch milliseconds) to filter execution records. */
		from_time?: number;
		/** End time (epoch milliseconds) to filter execution records. */
		to_time?: number;
	};
	'messageActions.listMessageActions': {
		/** Sync token for incremental synchronization. To fetch only message actions created or updated since the last request, provide the <code>sync_token</code> value from the previous response. For the initial request, omit this parameter or set it to null to retrieve all message actions.<br>… */
		sync_token?: string;
		/** Maximum number of message actions to return per page.<br> <b>Default</b>: 20<br> <b>Minimum</b>: <code>1</code><br> <b>Maximum limit</b>: 100 */
		limit?: number;
		/** Token for fetching the next page of results. If the response includes a <code>next_token</code>, use its value in this parameter to retrieve the next page. Omit this parameter or set it to null if there are no more pages to fetch.<br> <b>Maximum length</b>: <code>100</code> characters */
		next_token?: string;
		/** Text to search for in the names of Marketplace message actions.<br> <b>Maximum length</b>: <code>50</code> characters */
		search?: string;
		/** Page number of the Marketplace results to return. */
		page_number?: number;
		/** Scope used to filter the Marketplace message actions.<br> <b>Allowed values</b> <ul> <li><code>organization</code>: Returns the message actions that are available in your organization.</li> <li><code>public</code>: Returns the message actions that are publicly available.</li> </ul> */
		scope?: 'organization' | 'public';
	};
	'messageActions.updateExistingMessageAct': {
		/** Unique numeric identifier of the message action.<br> To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#MESSAGE_ACTION_ID" target="_blank">MESSAGE_ACTION_ID</a> in the Glossary page.' */
		message_action_id: ZohoCliqMessageactionsLongidRegexInput;
		/** Updated server URL where Cliq will forward handler events. Applicable only for <b>Webhook message actions</b>.<br> This field can be updated independently to redirect the action to a new endpoint.<br> <b>Maximum length</b>: 225 characters. */
		execution_url?: string;
		/** Updated name of the message action shown to users in the message action menu.<br> <b>Maximum length:</b> 30 characters. */
		name?: string;
		/** Updated hint text displayed below the message action name in the menu to provide additional context to users.<br> <b>Maximum length:</b> 128 characters. */
		hint?: string;
		/** Updated access level for the message action, determining its visibility and availability to users.<br> Allowed values are:<br> <ul> <li><code>organization</code>: Visible and accessible to all users within the organization.</li> <li><code>team</code>: Visible and accessible only to members of… */
		scope?: 'organization' | 'team' | 'personal';
		/** Updated list of <a href="/cliq/help/restapi/v3/glossary/#TEAM_ID" target="_blank">team_ids</a> that have access to the message action when <code>scope</code> is set to <code>team</code>. Each ID corresponds to a team within the organization.<br> <b>Minimum items</b>: <code>1</code><br>… */
		team_ids?: Array<number>;
		/** Updated multi-selection behavior. If set to <code>true</code>, users can select multiple messages and invoke the action on all selected messages simultaneously. If <code>false</code>, the action can only be applied to one message at a time. */
		multi_selectable?: boolean;
		/** Updated Base64-encoded string representing a custom icon image for the message action. This icon is displayed in the message action menu alongside the action name.<br> <b>Maximum length</b>: <code>3000000</code> characters */
		image?: string;
		/** Updated list of message types that the message action supports. Allowed values are:<br> <ul> <li><code>text</code>: The action can be applied to text messages.</li> <li><code>link</code>: The action can be applied to messages containing links.</li> <li><code>attachment</code>: The action can be… */
		message_types?: Array<'text' | 'link' | 'attachment'>;
	};
	'messageActions.updateMessageActionHandler': {
		/** Type of the message action handler. The only supported value is <code>execution_handler</code>, which is triggered when the message action is invoked. */
		handler_type: ZohoCliqMessageactionsHANDLERTYPERegexInput;
		/** Unique numeric identifier of the message action. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#MESSAGE_ACTION_ID" target="_blank">MESSAGE_ACTION_ID</a> in the Glossary page. */
		message_action_id: ZohoCliqMessageactionsLongidRegexInput;
		/** Updated Deluge script for the execution handler. This script is executed when the message action is invoked by users.<br> <b>Maximum length</b>: <code>256000</code> characters<br> <b>Maximum size:</b> 250KB.<br> <b>Note:</b> Applicable only for <b>Deluge message actions</b>. */
		script?: string;
		/** Updated list of data attributes to forward to your server in the webhook payload.<br> <b>Note:</b> Applicable only for <b>Webhook message actions</b>.<br> Message action handlers support all 5 permissions.<br> <b>Allowed values</b>: <ul> <li><code>chat</code>: Chat context (chat ID, type,… */
		permissions?: Array<
			'chat' | 'message' | 'user' | 'location' | 'attachments'
		>;
	};
	'messages.deleteMany': {
		/** The unique identifier of the chat. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** Comma-separated list of message IDs to delete.<br> <b>Maximum length</b>: <code>1000</code> characters<br> <b>Maximum items</b>: <code>100</code> */
		message_ids: string;
		/** Reason for deletion when an admin is deleting messages on behalf of other users.<br> <b>Allowed values:</b><br> <ul> <li><code>irrelevant_information</code>: The message contains information that is no longer relevant.</li> <li><code>obscene_content</code>: The message contains inappropriate or… */
		reason?: 'irrelevant_information' | 'obscene_content' | 'others';
		/** Optional comment providing additional context for the deletion reason when an admin is deleting messages on behalf of other users.<br> <b>Maximum length</b>: 250 characters. */
		comment?: string;
	};
	'messages.edit': {
		/** Unique identifier of the chat or channel chat. */
		chat_id: string;
		/** Unique ID of the message to edit. */
		message_id: string;
		/** Encrypted application key.<br> <b>Maximum length</b>: <code>250</code> characters */
		appkey?: string;
		/** Edited comment of the file message.<br> <b>Maximum length</b>: <code>1400</code> characters */
		comment?: string;
		/** Set to true if the message is in Rich Text Editor format. */
		rte?: boolean;
		/** Set to true to notify participants that the message was edited. */
		notify_edit?: boolean;
		/** Updated message text. */
		text: string;
		/** Message card. See the Message Cards page. */
		card?: Record<string, ZohoCliqJsonValue>;
		/** Buttons to attach to the message. See the Buttons page. */
		buttons?: Array<Record<string, ZohoCliqJsonValue>>;
		/** Slides of a custom message. See the Message Format page. */
		slides?: Array<Record<string, ZohoCliqJsonValue>>;
		/** Custom sender details. */
		bot?: Record<string, ZohoCliqJsonValue>;
		/** Style highlights such as markdown usage. */
		styles?: Record<string, ZohoCliqJsonValue>;
		/** Instant button references. */
		references?: Record<string, ZohoCliqJsonValue>;
		/** Notify participants that the message was edited. */
		body_notify_edit?: boolean;
		/** Remove the file from the message. */
		file_remove?: boolean;
	};
	'messages.forward': {
		/** Source chat and messages to forward. You can specify 1 to 25 message IDs from a single chat to forward in one request.<br> */
		source: {
			/** Chat ID from which messages will be forwarded. All message IDs must belong to this chat. */
			chat_id: string;
			/** List of message IDs to forward. All messages must be from the same source chat specified by <code>chat_id</code>. You can <b>forward a minimum of 1 message and a maximum of 25 messages</b> in a single request.<br> */
			message_ids: Array<string>;
		};
		/** Recipients to forward the messages to. You can specify up to 100 chat IDs and/or user IDs as recipients. Messages will be forwarded to all specified recipients based on the provided options.<br> */
		recipients: {
			/** Comma-separated list of chat IDs to forward messages to.<br> <b>Maximum length</b>: <code>3000</code> characters<br> <b>Maximum items</b>: <code>100</code> */
			chat_ids?: string;
			/** Comma-separated list of user IDs to forward messages to.<br> <b>Maximum length</b>: <code>3000</code> characters<br> <b>Maximum items</b>: <code>100</code> */
			user_ids?: string;
			/** When true, messages will be forwarded as a single combined message in the recipient chats, rather than individual messages. The content of the forwarded message will include all original messages grouped together. If false or not provided, each message will be forwarded separately in the… */
			forward_as_group?: boolean;
			/** When true, the forwarded message will include the name of the original sender for each message. This is applicable when <code>forward_as_group</code> is true to provide context about who sent each message in the group forward. If false or not provided, the original sender's name will not be… */
			show_original_sender?: boolean;
			/** Optional title to include with the forwarded message when <code>forward_as_group</code> is true. This title will be displayed at the top of the grouped forwarded message in the recipient chats. If not provided, no title will be shown. <br><b>Maximum length:</b> 255 characters. */
			title?: string;
		};
	};
	'messages.list': {
		/** Full-text search query to match message content. Supports keywords and phrases (in quotes)<br> <b>Maximum length</b>: 1000 characters. */
		query?: string;
		/** Maximum number of messages to return per page. Default is 50, maximum allowed is 50. */
		limit?: number;
		/** Pagination cursor returned from a previous response. Pass the <code>next_token</code> value exactly as received to fetch the next page. This value is a 64-bit integer cursor. */
		next_token?: number;
		/** Filter by sender ZUIDs. Provide a comma-separated list of user IDs to restrict results to messages sent by specific users.<br> <b>Maximum items</b>: <code>5</code> */
		from_user_ids?: string;
		/** Filter by recipient ZUIDs. Provide a comma-separated list of user IDs to restrict results to messages sent to specific users.<br> <b>Maximum items</b>: <code>5</code> */
		to_user_ids?: string;
		/** Filter messages that mention specific users. Provide a comma-separated list of user IDs to find messages that contain mentions of those users.<br> <b>Maximum items</b>: <code>5</code> */
		mentioned_user_ids?: string;
		/** Filter by chat IDs. Provide a comma-separated list of chat IDs to restrict results to specific chats.<br> <b>Maximum items</b>: <code>5</code> */
		chat_ids?: string;
		/** Filter by chat type. Comma-separated list in one string, for example <code>channel,bot</code>.<br> <b>Allowed values:</b><br> <ul> <li><code>guests</code>: Returns chats with guest users.</li> <li><code>threads</code>: Returns thread chats.</li> <li><code>channel</code>: Returns channels.</li>… */
		chat_type?: string;
		/** Filter messages within a specific thread by providing the parent chat ID (thread ID). This will return messages that are part of the specified thread. */
		parent_chatid?: string;
		/** Filter by channel type when searching within channels. Comma-separated list in one string, for example <code>team,external</code>.<br> <b>Allowed values:</b><br> <ul> <li><code>personal</code>: Returns personal channels.</li> <li><code>organisation</code>: Returns organisation channels.</li>… */
		channel_type?: string;
		/** Filter by team IDs when searching within team channels. Provide a comma-separated list of team IDs to restrict results to channels associated with specific teams.<br> <b>Maximum items</b>: <code>5</code> */
		team_ids?: string;
		/** When true, include messages from channels that the user has access to, even if they are not explicitly listed in the chat_ids parameter. This allows users to find relevant messages in channels they are part of without needing to specify each channel ID. */
		include_allowed_channels?: boolean;
		/** Start of the date range for the search. Accepts epoch time in milliseconds (Long) or <a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> format (e.g., 2024-01-01T00:00:00Z). Messages sent at or after this time will be included in the results. */
		from_time?: string;
		/** End of the date range for the search. Accepts epoch time in milliseconds (Long) or <a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> format (e.g., 2024-01-01T00:00:00Z). Note: from_time must be earlier than to_time, otherwise the request fails. */
		to_time?: string;
		/** Match by file name for messages that contain attachments. Supports partial matches and wildcards (e.g., "report*" to match "report_Q1.pdf"). Accepts a comma-separated list of file names.<br> <b>Maximum length</b>: <code>500</code> characters<br> <b>Maximum items</b>: <code>10</code> */
		file_name?: string;
		/** Filter by file type for messages that contain attachments. Provide a comma-separated list of MIME types (e.g., <code>image/png</code>, <code>application/pdf</code>) to find messages with specific types of attached files.<br> <b>Maximum length</b>: <code>500</code> characters<br> <b>Maximum… */
		file_type?: string;
		/** Full-text search query to match the content of attached files. This allows you to find messages based on the text within attachments, such as documents or PDFs. Supports keywords, phrases (in quotes), and boolean operators (AND, OR, NOT).<br> <b>Maximum length:</b> 500 characters. */
		file_content_query?: string;
		/** Filter by message type. Comma-separated list in one string, for example <code>text,link</code>.<br> <b>Allowed values:</b><br> <ul> <li><code>text</code>: Returns text messages.</li> <li><code>link</code>: Returns link attachments.</li> <li><code>file</code>: Returns file attachments.</li> </ul>… */
		message_type?: string;
		/** When true, only return messages that are pinned in their respective chats. Note: If this parameter is true, the chat_ids parameter must include exactly one chat ID to specify which chat's pinned messages to search within. */
		is_pinned?: boolean;
		/** When true, only return messages that contain mentions of users. */
		has_mentions?: boolean;
		/** Filter messages by star types. Provide a comma-separated list of star types to find messages that have been starred with specific types (e.g., "important,follow_up"). Send them as a single comma-separated string.<br> <b>Allowed values:</b><br> <ul> <li><code>all</code>: Returns stars of every… */
		star_types?: string;
		/** When true, include messages sent by bots in the search results. By default, bot messages are excluded from search results. */
		include_bot_messages?: boolean;
	};
	'messages.report': {
		/** Unique identifier of the chat or channel chat. */
		chat_id: string;
		/** List of message IDs to report.<br> */
		message_ids: Array<string>;
		/** Predefined reason for reporting the messages. */
		reason_code:
			| 'spam'
			| 'violence'
			| 'nudity'
			| 'security_risk'
			| 'inappropriate_content'
			| 'harassment'
			| 'others';
		/** Custom reason text.<br> <b>Maximum length</b>: <code>300</code> characters */
		reason?: string;
	};
	'messages.send': {
		/** The ID of the chat where the message should be posted. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		text: string;
		reply_to?: string;
		sync_message?: boolean;
		/** Mark the message as read for the user. */
		mark_as_read?: boolean;
		/** ID of the parent message from which the thread should be created. */
		thread_message_id?: string;
		/** Optional. If true, posts the thread message in the parent chat as well. */
		post_in_parent?: boolean;
		/** Optional. Title for the thread. Maximum 100 characters. */
		thread_title?: string;
		card?:
			| {
					/** The title of the message card. */
					title?: string;
					/** The visual theme of the message card.<br> <b>Allowed values</b>: modern-inline | poll | prompt */
					theme?: string;
					/** The URL of the thumbnail image for the message card. */
					thumbnail?: string;
			  }
			| {
					/** The title of the message card. */
					title?: string;
					/** The visual theme of the message card. */
					theme?: string;
			  }
			| ZohoCliqMessagecardsCardObjectInput;
		slides?:
			| Array<{
					/** The type of content.<br> <b>Allowed values</b>: table */
					type?: string;
					/** The title of the table. */
					title?: string;
					/** The actual content data corresponding to the specified type. */
					data?: {
						/** An array of table header names for the table columns. */
						headers?: Array<string>;
						/** Represents the data rows to be displayed in the table. Each row must be defined as a JSON object containing key-value pairs, where: <ul> <li>The key must exactly match one of the values defined in the headers array.</li> <li>The value represents the corresponding cell data for that column.</li>… */
						rows?: Array<Record<string, string>>;
						/** Defines the visual styling and layout behavior of the table. */
						styles?: {
							/** <ul> <li>Specifies the width distribution of each column in percentage.</li> <li>The number of values must match the number of columns defined in headers.</li> <li>The sum of all values must equal 100.</li> </ul> */
							width?: Array<number>;
							/** Freezes specific rows and columns so they remain visible while scrolling.<br> <b>Note:</b> A maximum of 2 rows and 2 columns can be frozen. */
							sticky?: {
								/** Number of rows to be frozen. */
								rows?: number;
								/** Number of columns to be frozen. */
								columns?: number;
							};
						};
					};
			  }>
			| Array<{
					/** The type of content.<br> <b>Allowed values</b>: list */
					type?: string;
					/** The title of the list. */
					title?: string;
					/** Represents the list items to be displayed in the message.<br> Each item in the array must be provided as a string, where each string represents a single list entry. */
					data?: Array<string>;
					/** Defines the visual styling of the list. */
					styles?: {
						/** Specifies the bullet or numbering style applied to the list.<br> <b>Allowed values</b>: disc | circle | square | decimal | lower-alpha | upper-alpha | lower-roman | upper-roman */
						type?: string;
					};
			  }>
			| Array<{
					/** The type of content.<br> <b>Allowed values</b>: label */
					type?: string;
					/** The title of the label. */
					title?: string;
					/** Represents the key-value details displayed inside the label.<br> Each item in the array must be a JSON object containing a <b>key-value pair</b>, where: <ul> <li>The key represents the field name.</li> <li>The value represents the corresponding field value.</li> </ul> Syntax for key-value pairs… */
					data?: Array<Record<string, ZohoCliqJsonValue>>;
			  }>
			| Array<{
					/** The type of content.<br> <b>Allowed values</b>: image */
					type?: string;
					/** The title of the image. */
					title?: string;
					/** Represents the list of image URLs to be displayed in the message card.<br> Each item in the array must be a publicly accessible image URL. The URLs should point directly to image resources (e.g., .png, .jpg, .jpeg, .webp). */
					data?: Array<Record<string, ZohoCliqJsonValue>>;
			  }>
			| Array<{
					/** The type of content.<br> <b>Allowed values</b>: percentage_chart */
					type?: string;
					/** The title of the chart. */
					title?: string;
					/** Represents the dataset to be displayed in the chart.<br> Each item in the array corresponds to one segment in the chart.<br> <b>Maximum Items</b>: 5 */
					data?: Array<{
						/** Defines the category name for the chart segment (what the segment represents).<br> <b>Maximum length</b>: 20 characters. */
						label?: string;
						/** Represents the numerical value of the chart segment. The size of each segment is calculated relative to other values in the dataset. */
						value?: number;
					}>;
					/** Defines the visual style or appearance of the chart.<br> The style value must be provided using the preview attribute */
					styles?: {
						/** Specifies the chart visualization style. <b>Allowed values</b>: pie | doughnut | semi_doughnut */
						preview?: string;
					};
			  }>
			| Array<{
					/** Specifies the type of visualization to be generated.<br> <b>Allowed values</b>: graph */
					type?: string;
					/** Specifies the visual styling configuration of the graph. */
					styles?: {
						/** Specifies the rendering style of the graph.<br> <b>Allowed values</b>: vertical_bar | vertical_stacked_bar | trend */
						preview?: string;
						/** Represents the label for the x-axis of the graph.<br> <b>Maximum length</b>: 20 characters. */
						x_axis?: string;
						/** Represents the label for the y-axis of the graph.<br> <b>Maximum length</b>: 20 characters. */
						y_axis?: string;
					};
					/** Represents the dataset to be plotted on the graph. Each item represents one category.<br> <b>Maximum items</b>: 5 */
					data?: Array<{
						/** Specifies the category name for which data is represented (for example: Products, Months, Integrations).<br> <b>Maximum length</b>: 20 characters. */
						category?: string;
						/** Represents the list of data points within the category.<br> <b>Maximum items</b>: 20 */
						values?: Array<{
							/** Specifies the identifier or name of the data point.<br> <b>Maximum length</b>: 20 characters. */
							label?: string;
							/** Specifies the numeric value associated with the label. This value is used to plot the graph. */
							value?: number;
						}>;
					}>;
			  }>
			| ZohoCliqMessagecardsSlidesInput;
		buttons?:
			| Array<{
					/** The display name of the button.<br> <b>Maximum number of characters allowed</b>: 20 */
					label: string;
					/** A tool tip indicating the button's function while hovering over.<br> <b>Maximum number of characters allowed</b>: 100 */
					hint?: string;
					/** "+" renders a positive (green outline) button. "-" renders a negative (red outline) button. */
					type: '+' | '-';
					/** Unique identifier for each button. This key can be defined to easily identify and differentiate the buttons clicked and execute the functionality. <b>Maximum number of characters allowed</b>: 100 */
					key?: string;
					/** An object containing the type of action the button should perform. */
					action: {
						/** The action type for a button. <b>Allowed values</b>: <ul> <li><a href="#invoke-function" target="_blank"><b>invoke.function</b></a>: Executes a predefined function created in Cliq Developer Console or Bots and tools.</li> <li><a href="#open-url" target="_blank"><b>open.url</b></a>: Opens a… */
						type:
							| 'invoke.function'
							| 'open.url'
							| 'system.api'
							| 'preview.url'
							| 'copy';
						/** An object with properties for each action type. The required properties depend on the action type specified.<br> <div id="invoke-function">Data object when the button action type is <b>invoke.function</b>:</div><br> <table> <thead> <tr> <th>Attribute</th> <th>Type</th> <th>Description</th> </tr>… */
						data: Record<string, ZohoCliqJsonValue>;
					};
			  }>
			| Array<{
					/** The display name of the button.<br> <b>Maximum number of characters allowed</b>: 20 */
					label: string;
					/** A tool tip indicating the button's function while hovering over.<br> <b>Maximum number of characters allowed</b>: 100 */
					hint?: string;
					/** "+" renders a positive (green outline) button. "-" renders a negative (red outline) button. */
					type: '+' | '-';
					/** Unique identifier for each button. This key can be defined to easily identify and differentiate the buttons clicked and execute the functionality. <b>Maximum number of characters allowed</b>: 100 */
					key?: string;
					/** An object containing the type of action the button should perform. */
					action: {
						/** The action type for a button. <b>Allowed values</b>: invoke.function | open.url | system.api | preview.url | copy */
						type:
							| 'invoke.function'
							| 'open.url'
							| 'system.api'
							| 'preview.url'
							| 'copy';
						/** An object with properties for each action type. The required properties depend on the action type specified.<br> */
						data: Record<string, ZohoCliqJsonValue>;
					};
			  }>;
		confirm?: {
			/** Confirmation dialog box title before the action is executed. Maximum number of characters allowed: 100 */
			title: string;
			/** Confirmation message displayed before the action is executed. Maximum number of characters allowed: 100 */
			description?: string;
			/** The input text prompt present in the confirmation dialog box. Maximum number of characters allowed: 300 This input field is used to collect user input (For example: authentication key or feedback) during confirmation or cancellation action. */
			input: string;
			/** (Optional) To set the visual style of the confirmation dialog box. Allowed Values: positive | neutral | negative If key is not provided, the theme of the dialog box will be set as positive by default. */
			emotion?: 'positive' | 'neutral' | 'negative';
			/** Label of the button present in the confirmation box. Maximum number of characters allowed: 100 */
			button_label: string;
			/** Label of the cancel button present in the confirmation box. Maximum number of characters allowed: 100 */
			cancel_button_label?: string;
			/** (Optional) To specify whether the input field is required or not. Allowed Values: true | false When set to true, an error must be thrown if the user does not provide any input. */
			mandatory?: 'true' | 'false';
		};
		/** An object containing button definitions referenced in the message text.<br> <ul> <li>Each key in this object corresponds to a reference key used in the text (e.g., "1", "2", "3").</li> <li>The value for each key is a button definition object containing the button's properties.</li> <li>Reference… */
		references?: {
			/** Each reference key (e.g., "1", "2", "3") maps to a button definition object.<br> <ul> <li>The reference key must match the key used in the message text within <code>$reference-key</code>.</li> <li>Each button definition contains a <code>type</code> (must be "button") and an <code>object</code>… */
			reference_key?: {
				/** The type of reference. For buttons, this must be "button". */
				type: 'button';
				/** The button object containing the button's configuration. */
				object: {
					/** The display name of the button.<br> <b>Maximum number of characters allowed</b>: 20 */
					label: string;
					/** The visual style of the button.<br> "+" renders a positive (green outline) button.<br> "-" renders a negative (red outline) button. */
					type?: '+' | '-';
					/** An object containing the type of action the button should perform. */
					action: {
						/** The action type for the button.<br> <b>Allowed values</b>: <ul> <li><a href="#instant-invoke-function" target="_blank"><b>invoke.function</b></a>: Executes a predefined function created in Cliq Developer Console or Bots and tools.</li> <li><a href="#instant-system-api"… */
						type: 'invoke.function' | 'system.api' | 'copy';
						/** An object with properties for each action type.<br><br> <div id="instant-invoke-function">Data object when the button action type is <b>invoke.function</b>:</div><br> <table> <thead> <tr> <th>Attribute</th> <th>Type</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td>name*</td>… */
						data: Record<string, ZohoCliqJsonValue>;
					};
					/** Optional custom arguments to be passed to the invoked function.<br> This can contain any key-value pairs required by your function. */
					arguments?: Record<string, ZohoCliqJsonValue>;
				};
			};
		};
	};
	'messages.sendToChannel': {
		/** ID of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_ID" target="_blank">CHANNEL_ID</a> in the Glossary page. */
		channel_id: string;
		/** Bot identifier for bot-sent messages. The bot must already be a participant in the channel. */
		bot_unique_name?: string;
		/** Extension authentication key. Use this along with bot_unique_name when sending messages as an extension bot. */
		appkey?: string;
		text: string;
		reply_to?: string;
		sync_message?: boolean;
		/** Mark the sent message as read for the user. By default, the message posted by the user remains unread. */
		mark_as_read?: boolean;
		/** ID of the parent message from which the thread should be created. */
		thread_message_id?: string;
		/** Optional. If true, posts the thread message in the parent chat as well. */
		post_in_parent?: boolean;
		/** Optional. Title for the thread. Maximum 100 characters. */
		thread_title?: string;
	};
	'messages.sendToNamedChannel': {
		/** Unique name of the channel. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHANNEL_UNIQUE_NAME" target="_blank">CHANNEL_UNIQUE_NAME</a> in the Glossary page. */
		channel_unique_name: string;
		/** Use this parameter to send a message in a channel as a bot. Note that the bot should already be a participant in the channel. */
		bot_unique_name?: string;
		/** Extension authentication key. Use this along with bot_unique_name when sending messages as an extension bot. */
		appkey?: string;
		text: string;
		reply_to?: string;
		sync_message?: boolean;
		/** Mark the sent message as read for the user. By default, the message posted by the user remains unread. */
		mark_as_read?: boolean;
		/** ID of the parent message from which the thread should be created. */
		thread_message_id?: string;
		/** Optional. If true, posts the thread message in the parent chat as well. */
		post_in_parent?: boolean;
		/** Optional. Title for the thread. Maximum 100 characters. */
		thread_title?: string;
		card?: ZohoCliqMessagecardsCardObjectInput;
		slides?: ZohoCliqMessagecardsSlidesInput;
	};
	'mobileSettings.getMobileSettings': Record<string, never>;
	'mobileSettings.updateMobileSettings': {
		/** Shows or hides summaries of shared files.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: File summaries are shown.</li> <li><code>disabled</code>: File summaries are hidden.</li> </ul> */
		file_summary?: 'enabled' | 'disabled';
		/** Controls whether media is uploaded in high quality.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Media is uploaded in high quality.</li> <li><code>disabled</code>: Media is uploaded in reduced quality.</li> </ul> */
		media_upload_quality?: 'enabled' | 'disabled';
		notification?: ZohoCliqMobilesettingsUpdateNotificationSettingsInput;
		/** Shows or hides chat summaries.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Chat summaries are shown.</li> <li><code>disabled</code>: Chat summaries are hidden.</li> </ul> */
		chat_summary?: 'enabled' | 'disabled';
		/** Shows or hides summaries of unread messages.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: Unread summaries are shown.</li> <li><code>disabled</code>: Unread summaries are hidden.</li> </ul> */
		unread_summary?: 'enabled' | 'disabled';
		/** Shows or hides the feedback dialog after a call ends.<br> <b>Allowed values</b>: <ul> <li><code>enabled</code>: The feedback dialog is shown.</li> <li><code>disabled</code>: The feedback dialog is not shown.</li> </ul> */
		'call-feedback-dialog'?: 'enabled' | 'disabled';
	};
	'pins.addPinnedMessage': {
		/** Unique identifier of the chat. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** ID of the message to pin. This message must already exist in the chat and cannot be deleted. */
		message_id: string;
		/** When the pin should expire. Accepts <a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> datetime strings (e.g., <code>"2026-04-19T19:09:44+05:30"</code>) or epoch timestamps (e.g., <code>1745068184000</code>). Use <code>-1</code> for no expiry. */
		expiry_time: string | number;
		/** Set to <code>true</code> to send a notification to chat participants about the new pin. Defaults to <code>false</code>. */
		notify: boolean;
		/** Set to <code>true</code> to pin as the primary (top) message. Defaults to <code>false</code>. If this is the first pin in the chat, it automatically becomes primary regardless of this value. */
		primary?: boolean;
	};
	'pins.deletePinnedMessages': {
		/** Unique identifier of the chat. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** List of message IDs to unpin. These messages must currently be pinned in the chat. If this field is omitted or an empty array is provided, all pinned messages in the chat are removed. <br><b>Maximum 25 message IDs can be provided in a single request.</b><br> */
		message_ids: Array<string>;
	};
	'pins.getPinnedMessages': {
		/** Unique identifier of the chat. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** Set to true to return the primary pinned message. */
		primary?: boolean;
		/** Maximum number of pinned messages to return. <br>Defaults to 20 if not specified. */
		limit?: number;
		/** Token from a previous response to fetch the next page of results. Omit to fetch the first page.<br> <b>Maximum length</b>: <code>250</code> characters */
		next_token?: string;
		/** Synchronization token for incremental sync of pinned messages.<br> Pass the <code>sync_token</code> received in an earlier response to fetch only updates after that sync point.<br> <b>Format</b>: base64 token.<br> <b>Maximum length</b>: 100 characters. */
		sync_token?: string;
	};
	'pins.reorderPinnedMessages': {
		/** Unique identifier of the chat. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** ID of the pinned message to move. */
		message_id: string;
		/** ID of the message above which to position. If omitted, the message is moved to the last position. */
		pin_above?: string;
		/** Required for reorder operation. Accepts <a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> datetime strings (e.g., <code>"2026-04-19T19:09:44+05:30"</code>) or epoch timestamps (e.g., <code>1745068184000</code>). The server rejects the request if this is stale. */
		last_sync_time: string | number;
	};
	'preferences.getUser': Record<string, never>;
	'preferences.updateUser': {
		/** Turns dark mode on or off for the Cliq interface.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Dark mode is on.</li> <li><code>disabled</code>: Dark mode is off.</li> </ul> */
		dark_mode?: 'enabled' | 'disabled';
		/** Number of the UI theme to use. Send the number as a string.<br> <b>Pattern</b>: <code>1</code> to <code>6</code> */
		ui_theme?: string;
		/** Theme number of the left sidebar. Send the number as a string, for example <code>"2"</code>.<br> <b>Allowed values</b>: <code>0</code>, <code>1</code>, <code>2</code>. */
		lhs_theme?: '0' | '1' | '2';
		/** Turns the display of emojis in messages on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Emojis are displayed in messages.</li> <li><code>disabled</code>: Emojis are shown as text.</li> </ul> */
		smileys?: 'enabled' | 'disabled';
		/** Message translation mode. Send the number as a string, for example <code>"2"</code>.<br> <b>Allowed values</b> <ul> <li><code>1</code>: Messages are translated manually.</li> <li><code>2</code>: Messages are translated automatically.</li> </ul> */
		translation_mode?: '1' | '2';
		/** Turns audio processing (noise cancellation) on or off for calls and meetings.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Noise cancellation is on.</li> <li><code>disabled</code>: Noise cancellation is off.</li> </ul> */
		av_noise_cancellation?: 'enabled' | 'disabled';
		/** Turns sending HD video in calls and meetings on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: HD video is sent.</li> <li><code>disabled</code>: HD video is not sent.</li> </ul> */
		av_hd_video?: 'enabled' | 'disabled';
		/** Turns desktop notifications on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Desktop notifications are on.</li> <li><code>disabled</code>: Desktop notifications are off.</li> </ul> */
		desktop_notification?: 'enabled' | 'disabled';
		/** Font to use in Cliq. <code>-1</code> selects the default font. */
		cliq_font?: number;
		/** Font size level to use in Cliq. */
		cliq_font_size?: number;
		/** Conference recording setting. Send the number as a string, for example <code>"2"</code>.<br> <b>Allowed values</b>: <code>-1</code>, <code>0</code>, <code>1</code>, <code>2</code>. */
		conference_recording?: '-1' | '0' | '1' | '2';
		/** Identifier of the default background to apply to your video in calls. <code>none</code> applies no background. */
		video_background?: string;
		/** Default filter to apply to your video in calls.<br> <b>Allowed values</b> <ul> <li><code>none</code>: No video filter is applied.</li> <li><code>grayscale</code>: A grayscale filter is applied to the video.</li> <li><code>sepia</code>: A sepia filter is applied to the video.</li> </ul> */
		video_filter?: 'none' | 'grayscale' | 'sepia';
		/** Shows or hides your last seen time from your contacts.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Your last seen time is visible.</li> <li><code>disabled</code>: Your last seen time is hidden.</li> </ul> */
		last_seen?: 'enabled' | 'disabled';
		/** Turns the notification sound for new chats on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: A sound plays for new chats.</li> <li><code>disabled</code>: No sound plays for new chats.</li> </ul> */
		new_chat_sound_notification?: 'enabled' | 'disabled';
		/** Turns the notification sound for new feed updates on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: A sound plays for new feed updates.</li> <li><code>disabled</code>: No sound plays for new feed updates.</li> </ul> */
		new_feed_sound_notification?: 'enabled' | 'disabled';
		/** Turns the notification sound for new emails on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: A sound plays for new emails.</li> <li><code>disabled</code>: No sound plays for new emails.</li> </ul> */
		new_mail_sound_notification?: 'enabled' | 'disabled';
		/** Turns the notification sound for contact status changes on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: A sound plays for contact status changes.</li> <li><code>disabled</code>: No sound plays for contact status changes.</li> </ul> */
		status_change_sound_notification?: 'enabled' | 'disabled';
		/** Turns the notification sound for all messages on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: A sound plays for all messages.</li> <li><code>disabled</code>: No sound plays for all messages.</li> </ul> */
		message_sound_notification?: 'enabled' | 'disabled';
		/** Turns the notification sound for direct messages on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: A sound plays for direct messages.</li> <li><code>disabled</code>: No sound plays for direct messages.</li> </ul> */
		direct_message_sound_notification?: 'enabled' | 'disabled';
		/** Turns the notification sound for @mentions on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: A sound plays for @mentions.</li> <li><code>disabled</code>: No sound plays for @mentions.</li> </ul> */
		mention_sound_notification?: 'enabled' | 'disabled';
		/** Turns the notification sound for events on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: A sound plays for events.</li> <li><code>disabled</code>: No sound plays for events.</li> </ul> */
		events_sound_notification?: 'enabled' | 'disabled';
		/** Turns the notification sound for bot messages on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: A sound plays for bot messages.</li> <li><code>disabled</code>: No sound plays for bot messages.</li> </ul> */
		bot_message_sound_notification?: 'enabled' | 'disabled';
		/** Turns the notification sound for group chat messages on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: A sound plays for group chat messages.</li> <li><code>disabled</code>: No sound plays for group chat messages.</li> </ul> */
		group_message_sound_notification?: 'enabled' | 'disabled';
		/** Turns the notification sound for channel messages on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: A sound plays for channel messages.</li> <li><code>disabled</code>: No sound plays for channel messages.</li> </ul> */
		channel_message_sound_notification?: 'enabled' | 'disabled';
		/** Turns the notification sound for reminders on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: A sound plays for reminders.</li> <li><code>disabled</code>: No sound plays for reminders.</li> </ul> */
		reminders_sound_notification?: 'enabled' | 'disabled';
		/** Turns the notification sound for messages in pinned chats on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: A sound plays for messages in pinned chats.</li> <li><code>disabled</code>: No sound plays for messages in pinned chats.</li> </ul> */
		pinnedchats_sound_notification?: 'enabled' | 'disabled';
		/** Turns the notification sound for reactions to your messages on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: A sound plays for reactions to your messages.</li> <li><code>disabled</code>: No sound plays for reactions to your messages.</li> </ul> */
		reactions_sound_notification?: 'enabled' | 'disabled';
		/** Turns the notification sound for hashtags on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: A sound plays for hashtags.</li> <li><code>disabled</code>: No sound plays for hashtags.</li> </ul> */
		hashtags_sound_notification?: 'enabled' | 'disabled';
		/** Turns the incoming call tone for audio and video calls on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The incoming call tone plays.</li> <li><code>disabled</code>: The incoming call tone does not play.</li> </ul> */
		av_call_sound_notification?: 'enabled' | 'disabled';
		/** Turns the incoming call tone for screen sharing calls on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The incoming call tone plays.</li> <li><code>disabled</code>: The incoming call tone does not play.</li> </ul> */
		screen_call_sound_notification?: 'enabled' | 'disabled';
		/** Turns visual notifications for new chat messages on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Visual notifications are shown for new chat messages.</li> <li><code>disabled</code>: Visual notifications are not shown for new chat messages.</li> </ul> */
		new_message_notification?: 'enabled' | 'disabled';
		/** Turns visual notifications for feeds on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Visual notifications are shown for feeds.</li> <li><code>disabled</code>: Visual notifications are not shown for feeds.</li> </ul> */
		feeds_notification?: 'enabled' | 'disabled';
		/** Turns visual notifications for contact status changes on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Visual notifications are shown for contact status changes.</li> <li><code>disabled</code>: Visual notifications are not shown for contact status changes.</li> </ul> */
		contact_status_notification?: 'enabled' | 'disabled';
		/** Turns visual notifications for calendar events on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Visual notifications are shown for calendar events.</li> <li><code>disabled</code>: Visual notifications are not shown for calendar events.</li> </ul> */
		calender_notification?: 'enabled' | 'disabled';
		/** Turns visual notifications for new emails on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Visual notifications are shown for new emails.</li> <li><code>disabled</code>: Visual notifications are not shown for new emails.</li> </ul> */
		new_mail_notification?: 'enabled' | 'disabled';
		/** Turns visual notifications for direct messages and @mentions on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Visual notifications are shown for direct messages and @mentions.</li> <li><code>disabled</code>: Visual notifications are not shown for direct messages and… */
		direct_message_notification?: 'enabled' | 'disabled';
		/** Turns visual notifications for @mentions on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Visual notifications are shown for @mentions.</li> <li><code>disabled</code>: Visual notifications are not shown for @mentions.</li> </ul> */
		mention_notification?: 'enabled' | 'disabled';
		/** Turns visual notifications for bot messages on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Visual notifications are shown for bot messages.</li> <li><code>disabled</code>: Visual notifications are not shown for bot messages.</li> </ul> */
		bot_message_notification?: 'enabled' | 'disabled';
		/** Turns visual notifications for group chat messages on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Visual notifications are shown for group chat messages.</li> <li><code>disabled</code>: Visual notifications are not shown for group chat messages.</li> </ul> */
		group_chat_notification?: 'enabled' | 'disabled';
		/** Turns visual notifications for channel messages on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Visual notifications are shown for channel messages.</li> <li><code>disabled</code>: Visual notifications are not shown for channel messages.</li> </ul> */
		channels_notification?: 'enabled' | 'disabled';
		/** Turns visual notifications for reminders on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Visual notifications are shown for reminders.</li> <li><code>disabled</code>: Visual notifications are not shown for reminders.</li> </ul> */
		reminder_notification?: 'enabled' | 'disabled';
		/** Turns visual notifications for pinned chats on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Visual notifications are shown for pinned chats.</li> <li><code>disabled</code>: Visual notifications are not shown for pinned chats.</li> </ul> */
		pinned_chats_notification?: 'enabled' | 'disabled';
		/** Turns visual notifications for reactions to your messages on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Visual notifications are shown for reactions to your messages.</li> <li><code>disabled</code>: Visual notifications are not shown for reactions to your messages.</li> </ul> */
		reactions_notification?: 'enabled' | 'disabled';
		/** Turns visual notifications for hashtags on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Visual notifications are shown for hashtags.</li> <li><code>disabled</code>: Visual notifications are not shown for hashtags.</li> </ul> */
		hashtag_notification?: 'enabled' | 'disabled';
		/** Shows or hides the message content in notifications.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Message content is shown in notifications.</li> <li><code>disabled</code>: Message content is hidden in notifications.</li> </ul> */
		message_in_notification?: 'enabled' | 'disabled';
		/** Turns pop-up (toast) notifications on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Pop-up notifications are shown.</li> <li><code>disabled</code>: Pop-up notifications are not shown.</li> </ul> */
		toast_notification?: 'enabled' | 'disabled';
		/** Notification tone for all messages.<br> <b>Allowed values</b> <ul> <li><code>cora</code>: Plays the cora tone.</li> <li><code>cue</code>: Plays the cue tone.</li> <li><code>celesta</code>: Plays the celesta tone.</li> <li><code>hail</code>: Plays the hail tone.</li> <li><code>bell</code>: Plays… */
		sound_notification_for_messages?:
			| 'cora'
			| 'cue'
			| 'celesta'
			| 'hail'
			| 'bell'
			| 'pac'
			| 'ting'
			| 'triangle'
			| 'wink'
			| 'heavenly'
			| 'violinping'
			| 'reverberate'
			| 'speedy'
			| 'musicboxduo'
			| 'musicboxtriplet';
		/** Notification tone for direct messages.<br> <b>Allowed values</b> <ul> <li><code>cora</code>: Plays the cora tone.</li> <li><code>cue</code>: Plays the cue tone.</li> <li><code>celesta</code>: Plays the celesta tone.</li> <li><code>hail</code>: Plays the hail tone.</li> <li><code>bell</code>:… */
		sound_notification_for_direct_message?:
			| 'cora'
			| 'cue'
			| 'celesta'
			| 'hail'
			| 'bell'
			| 'pac'
			| 'ting'
			| 'triangle'
			| 'wink'
			| 'heavenly'
			| 'violinping'
			| 'reverberate'
			| 'speedy'
			| 'musicboxduo'
			| 'musicboxtriplet';
		/** Notification tone for @mentions.<br> <b>Allowed values</b> <ul> <li><code>cora</code>: Plays the cora tone.</li> <li><code>cue</code>: Plays the cue tone.</li> <li><code>celesta</code>: Plays the celesta tone.</li> <li><code>hail</code>: Plays the hail tone.</li> <li><code>bell</code>: Plays the… */
		mention_notification_tone?:
			| 'cora'
			| 'cue'
			| 'celesta'
			| 'hail'
			| 'bell'
			| 'pac'
			| 'ting'
			| 'triangle'
			| 'wink'
			| 'heavenly'
			| 'violinping'
			| 'reverberate'
			| 'speedy'
			| 'musicboxduo'
			| 'musicboxtriplet';
		/** Notification tone for events.<br> <b>Allowed values</b> <ul> <li><code>cora</code>: Plays the cora tone.</li> <li><code>cue</code>: Plays the cue tone.</li> <li><code>celesta</code>: Plays the celesta tone.</li> <li><code>hail</code>: Plays the hail tone.</li> <li><code>bell</code>: Plays the… */
		events_notification_tone?:
			| 'cora'
			| 'cue'
			| 'celesta'
			| 'hail'
			| 'bell'
			| 'pac'
			| 'ting'
			| 'triangle'
			| 'wink'
			| 'heavenly'
			| 'violinping'
			| 'reverberate'
			| 'speedy'
			| 'musicboxduo'
			| 'musicboxtriplet';
		/** Notification tone for hashtags.<br> <b>Allowed values</b> <ul> <li><code>cora</code>: Plays the cora tone.</li> <li><code>cue</code>: Plays the cue tone.</li> <li><code>celesta</code>: Plays the celesta tone.</li> <li><code>hail</code>: Plays the hail tone.</li> <li><code>bell</code>: Plays the… */
		hashtags_tone?:
			| 'cora'
			| 'cue'
			| 'celesta'
			| 'hail'
			| 'bell'
			| 'pac'
			| 'ting'
			| 'triangle'
			| 'wink'
			| 'heavenly'
			| 'violinping'
			| 'reverberate'
			| 'speedy'
			| 'musicboxduo'
			| 'musicboxtriplet';
		/** Notification tone for bot messages.<br> <b>Allowed values</b> <ul> <li><code>cora</code>: Plays the cora tone.</li> <li><code>cue</code>: Plays the cue tone.</li> <li><code>celesta</code>: Plays the celesta tone.</li> <li><code>hail</code>: Plays the hail tone.</li> <li><code>bell</code>: Plays… */
		bot_message_tone?:
			| 'cora'
			| 'cue'
			| 'celesta'
			| 'hail'
			| 'bell'
			| 'pac'
			| 'ting'
			| 'triangle'
			| 'wink'
			| 'heavenly'
			| 'violinping'
			| 'reverberate'
			| 'speedy'
			| 'musicboxduo'
			| 'musicboxtriplet';
		/** Notification tone for group chat messages.<br> <b>Allowed values</b> <ul> <li><code>cora</code>: Plays the cora tone.</li> <li><code>cue</code>: Plays the cue tone.</li> <li><code>celesta</code>: Plays the celesta tone.</li> <li><code>hail</code>: Plays the hail tone.</li> <li><code>bell</code>:… */
		group_message_tone?:
			| 'cora'
			| 'cue'
			| 'celesta'
			| 'hail'
			| 'bell'
			| 'pac'
			| 'ting'
			| 'triangle'
			| 'wink'
			| 'heavenly'
			| 'violinping'
			| 'reverberate'
			| 'speedy'
			| 'musicboxduo'
			| 'musicboxtriplet';
		/** Notification tone for channel messages.<br> <b>Allowed values</b> <ul> <li><code>cora</code>: Plays the cora tone.</li> <li><code>cue</code>: Plays the cue tone.</li> <li><code>celesta</code>: Plays the celesta tone.</li> <li><code>hail</code>: Plays the hail tone.</li> <li><code>bell</code>:… */
		channel_message_tone?:
			| 'cora'
			| 'cue'
			| 'celesta'
			| 'hail'
			| 'bell'
			| 'pac'
			| 'ting'
			| 'triangle'
			| 'wink'
			| 'heavenly'
			| 'violinping'
			| 'reverberate'
			| 'speedy'
			| 'musicboxduo'
			| 'musicboxtriplet';
		/** Notification tone for reminders.<br> <b>Allowed values</b> <ul> <li><code>cora</code>: Plays the cora tone.</li> <li><code>cue</code>: Plays the cue tone.</li> <li><code>celesta</code>: Plays the celesta tone.</li> <li><code>hail</code>: Plays the hail tone.</li> <li><code>bell</code>: Plays the… */
		reminders_tone?:
			| 'cora'
			| 'cue'
			| 'celesta'
			| 'hail'
			| 'bell'
			| 'pac'
			| 'ting'
			| 'triangle'
			| 'wink'
			| 'heavenly'
			| 'violinping'
			| 'reverberate'
			| 'speedy'
			| 'musicboxduo'
			| 'musicboxtriplet';
		/** Notification tone for reactions to your messages.<br> <b>Allowed values</b> <ul> <li><code>cora</code>: Plays the cora tone.</li> <li><code>cue</code>: Plays the cue tone.</li> <li><code>celesta</code>: Plays the celesta tone.</li> <li><code>hail</code>: Plays the hail tone.</li>… */
		reactions_tone?:
			| 'cora'
			| 'cue'
			| 'celesta'
			| 'hail'
			| 'bell'
			| 'pac'
			| 'ting'
			| 'triangle'
			| 'wink'
			| 'heavenly'
			| 'violinping'
			| 'reverberate'
			| 'speedy'
			| 'musicboxduo'
			| 'musicboxtriplet';
		/** Notification tone for messages in pinned chats.<br> <b>Allowed values</b> <ul> <li><code>cora</code>: Plays the cora tone.</li> <li><code>cue</code>: Plays the cue tone.</li> <li><code>celesta</code>: Plays the celesta tone.</li> <li><code>hail</code>: Plays the hail tone.</li>… */
		pinnedchats_tone?:
			| 'cora'
			| 'cue'
			| 'celesta'
			| 'hail'
			| 'bell'
			| 'pac'
			| 'ting'
			| 'triangle'
			| 'wink'
			| 'heavenly'
			| 'violinping'
			| 'reverberate'
			| 'speedy'
			| 'musicboxduo'
			| 'musicboxtriplet';
		/** Shows or hides contact photos in the chat list.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Contact photos are shown.</li> <li><code>disabled</code>: Contact photos are hidden.</li> </ul> */
		contact_photo?: 'enabled' | 'disabled';
		/** Turns underlining of links in messages on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Links are underlined.</li> <li><code>disabled</code>: Links are not underlined.</li> </ul> */
		underlinelinks?: 'enabled' | 'disabled';
		/** Turns text magnification on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Text magnification is on.</li> <li><code>disabled</code>: Text magnification is off.</li> </ul> */
		magnify_text?: 'enabled' | 'disabled';
		/** Shows or hides the focus indicator for keyboard navigation.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The focus indicator is shown.</li> <li><code>disabled</code>: The focus indicator is hidden.</li> </ul> */
		focus_indicator?: 'enabled' | 'disabled';
		/** Font spacing level to use in Cliq. */
		cliq_font_spacing?: number;
		/** Number of the emoji style to use. Send the number as a string.<br> <b>Pattern</b>: <code>1</code> to <code>7</code> */
		smileypreference?: string;
		/** Turns speech detection on or off. When it is on, Cliq shows an indication if you speak while muted.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Speech detection is on.</li> <li><code>disabled</code>: Speech detection is off.</li> </ul> */
		av_speech_detection?: 'enabled' | 'disabled';
		/** Turns automatic picture-in-picture on or off for calls and meetings.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Picture-in-picture opens automatically.</li> <li><code>disabled</code>: Picture-in-picture does not open automatically.</li> </ul> */
		av_auto_pip?: 'enabled' | 'disabled';
		/** Turns the live transcript on or off by default for all meetings.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The live transcript is on by default.</li> <li><code>disabled</code>: The live transcript is off by default.</li> </ul> */
		av_livetranscript_always_on?: 'enabled' | 'disabled';
		/** Turns automatic translation of the live transcript to your Cliq language on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The transcript is translated automatically.</li> <li><code>disabled</code>: The transcript is not translated.</li> </ul> */
		av_translate_livetranscript?: 'enabled' | 'disabled';
		/** Font size level of the live transcript. */
		av_livetranscript_fontsize?: number;
		/** Turns notifications for messages in the conference chat on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: You are notified of conference chat messages.</li> <li><code>disabled</code>: You are not notified of conference chat messages.</li> </ul> */
		huddle_notify_msg?: 'enabled' | 'disabled';
		/** Turns mirroring of your own video in group calls on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Your video is mirrored.</li> <li><code>disabled</code>: Your video is not mirrored.</li> </ul> */
		huddle_mirror_video?: 'enabled' | 'disabled';
		/** Shows or hides call information permanently on the group call screen.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Call information is always shown.</li> <li><code>disabled</code>: Call information is not always shown.</li> </ul> */
		huddle_sticky_info?: 'enabled' | 'disabled';
		/** Identifier of the theme to apply in conference calls. */
		conference_theme?: string;
		/** Turns read receipts on or off. The key is spelled <code>read_reciept</code>.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: Read receipts are on.</li> <li><code>disabled</code>: Read receipts are off.</li> </ul> */
		read_reciept?: 'enabled' | 'disabled';
		/** Turns notifications for unread chats on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: You are notified of unread chats.</li> <li><code>disabled</code>: You are not notified of unread chats.</li> </ul> */
		unread_chat_notify?: 'enabled' | 'disabled';
		/** Turns notifications for unread @mentions on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: You are notified of unread @mentions.</li> <li><code>disabled</code>: You are not notified of unread @mentions.</li> </ul> */
		unread_mention_notify?: 'enabled' | 'disabled';
		/** Turns notifications for chat invitations on or off.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: You are notified of chat invitations.</li> <li><code>disabled</code>: You are not notified of chat invitations.</li> </ul> */
		chat_invite_notify?: 'enabled' | 'disabled';
		/** Shows or hides the Translate option on messages.<br> <b>Allowed values</b> <ul> <li><code>enabled</code>: The Translate option is shown.</li> <li><code>disabled</code>: The Translate option is hidden.</li> </ul> */
		show_translate_option?: 'enabled' | 'disabled';
	};
	'reminders.batchEdit': {
		/** List of reminder objects to reschedule.<br> <b>Maximum items</b>: 25 per request.<br> */
		reminders: Array<{
			/** Unique identifier of the reminder to reschedule. */
			reminder_id: string;
			/** New reminder time in epoch milliseconds. */
			time: number;
		}>;
	};
	'reminders.getInChat': {
		/** Unique identifier of the chat or channel. Use this to scope the reminders retrieval to a specific conversation. */
		chat_id: string;
		/** Number of results per page.<br> <b>Minimum</b>: <code>1</code><br> <b>Maximum</b>: <code>25</code> */
		limit: number;
		/** Token to retrieve the next set of reminders. Pass the value returned by the previous response unchanged.<br> <b>Maximum length</b>: <code>255</code> characters<br> Allowed characters: letters, digits and <code>+ _ - / % =</code> only. */
		next_set_token?: string;
	};
	'reminders.triggerNotification': {
		/** Unique identifier of the reminder whose assignees should be notified immediately. Must be a reminder assigned to other users, not a self-assigned reminder.<br>To retrieve this ID, use the <a href="#get-reminders-in-a-chat" target="_blank">Get reminders in a chat</a> endpoint or the <a… */
		reminder_id: string;
	};
	'reminders.updateStatus': {
		/** Unique identifier of the reminder to update. Use this to target the specific recurring reminder whose status needs to be marked as completed.<br>To retrieve this ID, use the <a href="#get-reminders-in-a-chat" target="_blank">Get reminders in a chat</a> endpoint or the <a… */
		reminder_id: string;
		/** New status to apply to the reminder.<br> <b>Allowed values</b>:<br> <ul> <li><code>completed</code>: Marks the reminder as done. When used with <code>apply_to: all_occurrences</code>, marks all occurrences of a recurring reminder as completed.</li> </ul> */
		status: 'completed';
		/** Scope of the status update. Optional.<br> <b>Allowed values</b>:<br> <ul> <li><code>all_occurrences</code>: Applies the status update across every occurrence of a recurring reminder. Not applicable for one-time reminders.</li> </ul> */
		apply_to?: 'all_occurrences';
	};
	'scheduledMessages.bulkRescheduleScheduledMessages': {
		/** Unique identifier of the chat or channel. All matching scheduled messages within this chat will be updated by the bulk reschedule operation.<br>To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** Operation type for this request.<br> <b>Allowed values</b>:<br> <ul> <li><code>reschedule</code>: Triggers a bulk rescheduling operation for all matching messages in the chat. Use <code>apply_to</code> to specify the message type to target.</li> </ul> */
		status: 'reschedule';
		/** Scope of scheduled messages to update in this operation.<br> <b>Allowed values</b>:<br> <ul> <li><code>all_time_based</code>: Targets all time-based scheduled messages that match the <code>time</code> field. Requires <code>time</code> and <code>schedule_time</code>.</li>… */
		apply_to?: 'all_time_based' | 'all_status_based';
		/** Existing scheduled delivery time to match, in epoch milliseconds. Required when <code>apply_to</code> is <code>all_time_based</code>.<br> Only messages scheduled at this exact time will be updated. */
		time?: number;
		/** New delivery time to apply to all matched messages, in epoch milliseconds. Required when <code>apply_to</code> is <code>all_time_based</code>. */
		schedule_time?: number;
		/** Timezone to apply for time fields. Example: <code>Asia/Kolkata</code>.<br> <b>Maximum length</b>: 100 characters. */
		schedule_timezone?: string;
		/** Current status trigger to match for bulk update. Required when <code>apply_to</code> is <code>all_status_based</code>.<br> <b>Allowed values</b>:<br> <ul> <li><code>check_in</code>: Matches messages scheduled to send when the sender checks in.</li> <li><code>check_out</code>: Matches messages… */
		existing_status?: 'check_in' | 'check_out' | 'user_available' | 'call_end';
		/** New status trigger to apply to all matched messages. Required when <code>apply_to</code> is <code>all_status_based</code>.<br> <b>Allowed values</b>:<br> <ul> <li><code>check_in</code>: Delivers the message when the sender checks in.</li> <li><code>check_out</code>: Delivers the message when the… */
		schedule_status?: 'check_in' | 'check_out' | 'user_available' | 'call_end';
	};
	'scheduledMessages.deleteScheduledMessage': {
		/** Unique identifier of the chat or channel that contains the scheduled message to be deleted.<br>To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** Unique identifier of the scheduled message to delete. Use this to target the specific pending message to remove.<br>To retrieve this ID, use the <a href="#list-all-scheduled-messages" target="_blank">List all scheduled messages</a> endpoint. */
		scheduled_message_id: string;
	};
	'scheduledMessages.deleteScheduledMessagesInChat': {
		/** Unique identifier of the chat or channel. All scheduled messages within this chat will be permanently removed.<br>To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
	};
	'scheduledMessages.editScheduledMessage': {
		/** Unique identifier of the chat or channel that contains the scheduled message to be edited.<br>To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** Unique identifier of the scheduled message to edit. Use this to target a specific pending message within the chat.<br>To retrieve this ID, use the <a href="#list-all-scheduled-messages" target="_blank">List all scheduled messages</a> endpoint. */
		scheduled_message_id: string;
		/** Updated message text content to replace the existing text.<br> <b>Maximum length</b>: 5000 characters. */
		text?: string;
		/** New scheduled delivery time for the message, in epoch milliseconds. Replaces the existing scheduled time. */
		schedule_time?: number;
		/** Timezone to use for the updated scheduled time. Example: <code>Asia/Kolkata</code>.<br> <b>Maximum length</b>: 100 characters. */
		schedule_timezone?: string;
		/** New status trigger for the message. When provided, switches the message from time-based to status-based scheduling.<br> <b>Allowed values</b>:<br> <ul> <li><code>check_in</code>: Delivers the message when the sender checks in.</li> <li><code>check_out</code>: Delivers the message when the sender… */
		schedule_status?: 'check_in' | 'check_out' | 'user_available' | 'call_end';
		/** Controls removal of an existing file attachment from the scheduled message.<br> <b>Allowed values</b>:<br> <ul> <li><code>true</code>: Removes the existing file attachment from the message. The message text and schedule remain unchanged.</li> <li><code>false</code>: Retains the existing file… */
		file_remove?: boolean;
	};
	'scheduledMessages.listScheduledMessages': {
		/** Number of results per page. Default is 50.<br> <b>Minimum</b>: <code>1</code><br> <b>Maximum</b>: <code>100</code> */
		limit?: number;
		/** Pagination cursor returned from a previous response. Pass this value to retrieve the next page of results.<br> <b>Maximum length</b>: <code>1000</code> characters */
		next_token?: string;
		/** Token from a previous response used to fetch only changes since the last sync. Pass this to retrieve only new or updated records instead of the full list.<br> <b>Maximum length</b>: <code>1000</code> characters */
		sync_token?: string;
	};
	'scheduledMessages.listScheduledMessagesInChat': {
		/** Unique identifier of the chat or channel. Use this to scope the scheduled messages retrieval to a specific conversation.<br>To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** Number of results per page. Default is 50.<br> <b>Minimum</b>: <code>1</code><br> <b>Maximum</b>: <code>25</code> */
		limit?: number;
	};
	'scheduledMessages.sendScheduledMessagesNow': {
		/** Unique identifier of the chat or channel. Determines which chat's scheduled messages are targeted for immediate delivery.<br>To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#CHAT_ID" target="_blank">CHAT_ID</a> in the Glossary page. */
		chat_id: string;
		/** Operation trigger to send messages immediately.<br> <b>Allowed values</b>:<br> <ul> <li><code>send</code>: Triggers immediate delivery of the specified scheduled message or all pending messages in the chat.</li> </ul> */
		status: 'send';
		/** Unique identifier of a specific scheduled message to send immediately. When provided, only that message is sent.<br> Omit this field and use <code>apply_to</code> to send all pending messages instead. */
		id?: string;
		/** Scope of messages to send when no <code>id</code> is provided.<br> <b>Allowed values</b>:<br> <ul> <li><code>all</code>: Sends all pending scheduled messages in the chat immediately.</li> </ul> */
		apply_to?: 'all';
	};
	'schedulers.create': {
		/** Name of the scheduler.<br> <b>Maximum length</b>: <code>30</code><br> <b>Notes</b>: Names must be unique within an organization. Allowed characters are alphanumeric, spaces, and common punctuation. */
		name: string;
		/** Description of the scheduler.<br> <b>Maximum length</b>: <code>300</code> */
		description: string;
		recurrence: ZohoCliqSchedulersRecurrenceObjectInput;
	};
	'schedulers.delete': {
		/** Unique numeric identifier of the platform component (command, function, widget, message action, scheduler, or extension). To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#LONG_ID" target="_blank">LONG_ID</a> in the Glossary page. */
		long_id: ZohoCliqSchedulersLongidRegexInput;
	};
	'schedulers.disable': {
		/** Unique numeric identifier of the platform component (command, function, widget, message action, scheduler, or extension). To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#LONG_ID" target="_blank">LONG_ID</a> in the Glossary page. */
		long_id: ZohoCliqSchedulersLongidRegexInput;
	};
	'schedulers.edit': {
		/** Unique numeric identifier of the platform component (command, function, widget, message action, scheduler, or extension). To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#LONG_ID" target="_blank">LONG_ID</a> in the Glossary page. */
		long_id: ZohoCliqSchedulersLongidRegexInput;
		/** Updated name of the scheduler.<br> <b>Maximum length</b>: <code>30</code> */
		name?: string;
		/** Updated description of the scheduler.<br> <b>Maximum length</b>: <code>300</code> */
		description?: string;
		recurrence?: ZohoCliqSchedulersRecurrenceObjectInput;
	};
	'schedulers.enable': {
		/** Unique numeric identifier of the platform component (command, function, widget, message action, scheduler, or extension). To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#LONG_ID" target="_blank">LONG_ID</a> in the Glossary page. */
		long_id: ZohoCliqSchedulersLongidRegexInput;
	};
	'schedulers.get': {
		/** Unique numeric identifier of the platform component (command, function, widget, message action, scheduler, or extension). To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#LONG_ID" target="_blank">LONG_ID</a> in the Glossary page. */
		long_id: ZohoCliqSchedulersLongidRegexInput;
	};
	'schedulers.getDetailsSpecificSche': {
		/** Unique numeric identifier of the platform component (command, function, widget, message action, scheduler, or extension). To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#LONG_ID" target="_blank">LONG_ID</a> in the Glossary page. */
		long_id: ZohoCliqSchedulersLongidRegexInput;
		/** Name of the scheduler execution handler.<br> <b>Allowed values</b> <ul> <li><code>execution_handler</code>: The handler that runs each time the scheduler fires.</li> </ul> */
		scheduler_exe_handler_names: ZohoCliqSchedulersSchedulerExeHandlerNamesRegexInput;
	};
	'schedulers.list': {
		/** Maximum number of schedulers to return.<br> <b>Minimum</b>: <code>1</code> */
		limit?: number;
		/** Pagination cursor. Fetch the next page of schedulers after this token.<br> <b>Maximum length</b>: <code>100</code> */
		next_token?: ZohoCliqSchedulersBase64RegexInput;
		/** Sync cursor. Fetch the schedulers updated since the last sync.<br> <b>Maximum length</b>: <code>100</code> */
		sync_token?: ZohoCliqSchedulersBase64RegexInput;
	};
	'schedulers.listHandlerExecutions': {
		/** Unique numeric identifier of the platform component (command, function, widget, message action, scheduler, or extension). To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#LONG_ID" target="_blank">LONG_ID</a> in the Glossary page. */
		long_id: ZohoCliqSchedulersLongidRegexInput;
		/** Name of the scheduler execution handler.<br> <b>Allowed values</b> <ul> <li><code>execution_handler</code>: The handler that runs each time the scheduler fires.</li> </ul> */
		scheduler_exe_handler_names: ZohoCliqSchedulersSchedulerExeHandlerNamesRegexInput;
		/** Start time (epoch ms) to filter execution records.<br> <b>Unit</b>: Epoch milliseconds */
		from_time?: number;
		/** End time (epoch ms) to filter execution records.<br> <b>Unit</b>: Epoch milliseconds */
		to_time?: number;
	};
	'schedulers.updateHandler': {
		/** Unique numeric identifier of the platform component (command, function, widget, message action, scheduler, or extension). To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#LONG_ID" target="_blank">LONG_ID</a> in the Glossary page. */
		long_id: ZohoCliqSchedulersLongidRegexInput;
		/** Name of the scheduler execution handler.<br> <b>Allowed values</b> <ul> <li><code>execution_handler</code>: The handler that runs each time the scheduler fires.</li> </ul> */
		scheduler_exe_handler_names: ZohoCliqSchedulersSchedulerExeHandlerNamesRegexInput;
		/** Deluge source code of the handler.<br> <b>Maximum length</b>: <code>256000</code> */
		script?: string;
		/** Consents the handler needs to run.<br> <b>Maximum items</b>: <code>5</code><br> <b>Allowed values</b> <ul> <li><code>chat</code>: Lets the handler access chat data.</li> <li><code>location</code>: Lets the handler access location data.</li> <li><code>message</code>: Lets the handler access… */
		permissions?: Array<
			'chat' | 'location' | 'message' | 'user' | 'attachments'
		>;
	};
	'stars.listStarredMessages': {
		/** Filter starred messages to only include those from a specific chat. Provide the chat ID in the format "2000000012345_2000000067890". If omitted, starred messages from all chats will be included.<br> <b>Maximum length</b>: <code>100</code> characters */
		chat_id?: string;
		/** Filter starred messages by a specific star type. <br><br> <b>Maximum length</b>: <code>9</code> characters<br> <b>Allowed values:</b><br> <ul> <li><code>important</code>: Mark messages that require special attention or contain critical information.</li> <li><code>to_do</code>: Flag messages… */
		star_type?:
			| 'important'
			| 'to_do'
			| 'note'
			| 'manager'
			| 'follow_up'
			| 'all';
		/** <ul> <li>Lower bound timestamp for the time the message was starred.</li> <li>Accepts epoch milliseconds (for example, <code>1704067200000</code>) or <a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> datetime strings (for example,… */
		from_time?: string;
		/** <ul> <li>Upper bound timestamp for the time the message was starred.</li> <li>Accepts epoch milliseconds (for example, <code>1735689599999</code>) or <a href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601</a> datetime strings (for example,… */
		to_time?: string;
		/** Maximum number of starred messages to return in the response.<br> <b>Maximum limit</b>:50<br> <b>Default</b>:50<br> If the total number of starred messages exceeds this limit, a pagination token will be included in the response to retrieve the next page of results. */
		limit?: number;
		/** Opaque pagination token to retrieve the next page of results.<br> <b>Maximum length</b>: <code>200</code> characters<br> <ul> <li>This token is provided in the response when there are more results available than can fit in a single response.</li> <li>To retrieve the next page, include this token… */
		next_token?: string;
		/** Synchronization token for incremental updates. <ul> <li>This token is returned in the response to help clients sync local state.</li> <li>When provided in a request, only starred message changes after that sync point are returned.</li> <li>If omitted, results are returned based on the other… */
		sync_token?: string;
	};
	'stars.starMessage': {
		/** The unique identifier of the chat containing the message to be starred. */
		chat_id: string;
		/** The unique identifier of the message to be starred. */
		message_id: string;
		/** The category of the star to apply to the message. This determines how the message will be organized and retrieved in starred messages lists. <br><br> <b>Allowed values:</b><br> <ul> <li><code>important</code>: Mark messages that require special attention or contain critical information.</li>… */
		star_type: 'important' | 'to_do' | 'note' | 'manager' | 'follow_up';
	};
	'stars.unstarMessage': {
		/** The unique identifier of the message to be unstarred.<br> Use the <a href="/cliq/help/restapi/v3/stars/#list-starred-messages" target="_blank">Retrieve Starred Messages</a> endpoint to get the message IDs of starred messages. */
		message_id: string;
	};
	'tags.follow': {
		/** Unique numeric identifier of the hashtag.<br> <ul> <li><b>Pattern</b>: <code>^[0-9]+$</code></li> </ul> */
		tag_id: string;
	};
	'tags.get': {
		/** Unique numeric identifier of the hashtag.<br> <ul> <li><b>Pattern</b>: <code>^[0-9]+$</code></li> </ul> */
		tag_id: string;
	};
	'tags.list': {
		/** Hashtag name to search for.<br> <ul> <li><b>Maximum length</b>: <code>100</code> characters</li> </ul> */
		search?: string;
		/** Token from the previous response to fetch the next set of hashtags.<br> <ul> <li><b>Maximum length</b>: <code>10000</code> characters</li> </ul> */
		next_token?: string;
		/** Maximum number of hashtags to return. */
		limit?: number;
		/** Set to followed to search only followed hashtags.<br><br> <b>Allowed values</b><br> <ul> <li><code>followed</code>: Returns only the hashtags that the current user follows.</li> </ul> */
		status?: 'followed';
		/** Sort order of the hashtags.<br><br> <b>Allowed values</b><br> <ul> <li><code>name</code>: Sorts by hashtag name.</li> <li><code>usage</code>: Sorts by how many times the hashtag has been used.</li> <li><code>time</code>: Sorts by time.</li> </ul> */
		sort_by?: 'name' | 'usage' | 'time';
		/** User ID of the sender whose hashtags are fetched.<br> <ul> <li><b>Pattern</b>: <code>^[0-9]+$</code></li> </ul> */
		sender_id?: string;
		/** Chat ID for composer suggestions.<br> <ul> <li><b>Pattern</b>: <code>^[A-Za-z0-9:_-]+$</code></li> </ul> */
		chat_id?: string;
		/** Set to true to get hashtag suggestions. */
		suggestions?: boolean;
		/** Type of hashtags to fetch.<br><br> <b>Allowed values</b><br> <ul> <li><code>attachment</code>: Hashtags applied to files.</li> <li><code>text</code>: Hashtags applied in text messages.</li> </ul> */
		type?: 'attachment' | 'text';
	};
	'tags.unfollow': {
		/** Unique numeric identifier of the hashtag.<br> <ul> <li><b>Pattern</b>: <code>^[0-9]+$</code></li> </ul> */
		tag_id: string;
	};
	'threads.addFollowersTo': {
		/** Chat ID of the thread for which the list of followers needs to be added To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#THREAD_CHAT_ID" target="_blank">THREAD_CHAT_ID</a> in the Glossary page. */
		thread_chat_id: string;
		/** List of user IDs to add as followers to the thread.<br> <b>Maximum items</b>: <code>100</code><br> */
		user_ids: Array<string>;
	};
	'threads.getDetails': {
		/** The unique identifier of the thread chat. */
		thread_chat_id: string;
	};
	'threads.getFollowers': {
		/** Chat ID of the thread for which the list of followers needs to be retrieved To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#THREAD_CHAT_ID" target="_blank">THREAD_CHAT_ID</a> in the Glossary page. */
		thread_chat_id: string;
		/** Comma-separated list of additional fields to include in the response.<br> <b>Maximum items</b>: <code>6</code> */
		fields?: string;
	};
	'threads.getMainMessage': {
		/** The CHAT_ID of the thread whose main (original) message is to be retrieved To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#THREAD_CHAT_ID" target="_blank">THREAD_CHAT_ID</a> in the Glossary page. */
		thread_chat_id: string;
		/** Comma-separated list of message properties to return. Use it to get specific message properties alone, for example to update an interactive message.<br> <b>Allowed values</b> <ul> <li><code>native_widget</code>: Returns the native widget properties of the message.</li>… */
		fields?: string;
	};
	'threads.getMembers': {
		/** The ID of the thread from which members need to be retrieved. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#THREAD_CHAT_ID" target="_blank">THREAD_CHAT_ID</a> in the Glossary page. */
		thread_chat_id: string;
		/** Use this parameter to get details of members participating in the thread. Comma-separated list in one string, for example <code>user_id,email_id</code>.<br> <b>Allowed values</b>: <ul> <li><b>user_id</b> - Unique identifier for the user in Cliq.</li> <li><b>email_id</b> - Email address of the… */
		fields?: string;
		/** Token to fetch the next set of chat participants.<br> <b>Maximum length</b>: <code>10000</code> characters */
		next_token?: string;
	};
	'threads.getNonFollowers': {
		/** Chat ID of the thread for which the list of non-followers needs to be retrieved To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#THREAD_CHAT_ID" target="_blank">THREAD_CHAT_ID</a> in the Glossary page. */
		thread_chat_id: string;
		/** Comma-separated list of additional fields to include in the response.<br> <b>Maximum items</b>: <code>6</code> */
		fields?: string;
	};
	'threads.joinFollow': {
		/** CHAT ID of the thread to which the authenticated user should be added as a follower To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#THREAD_CHAT_ID" target="_blank">THREAD_CHAT_ID</a> in the Glossary page. */
		thread_chat_id: string;
	};
	'threads.leave': {
		/** The ID of the thread that you wish to leave. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#THREAD_CHAT_ID" target="_blank">THREAD_CHAT_ID</a> in the Glossary page. */
		thread_chat_id: string;
	};
	'threads.leaveUnfollow': {
		/** CHAT ID of the thread to which the authenticated user should be removed as a follower To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#THREAD_CHAT_ID" target="_blank">THREAD_CHAT_ID</a> in the Glossary page. */
		thread_chat_id: string;
	};
	'threads.list': {
		/** Chat ID of the parent chat of the threads. */
		parent_chat_id: string;
		/** Maximum number of threads to return. */
		limit?: number;
		/** Token from the previous response to fetch the next page of results.<br> <b>Maximum length</b>: <code>250</code> characters */
		next_token?: string;
		/** Token from the previous response to fetch the latest threads.<br> <b>Maximum length</b>: <code>100</code> characters */
		sync_token?: string;
		/** State of the threads to fetch. */
		state?: 'followed' | 'not_followed' | 'all';
		/** Type of the threads to fetch. */
		type?: 'open' | 'closed';
		/** Token from the previous search response to fetch more search results.<br> <b>Maximum length</b>: <code>250</code> characters */
		next_search_token?: string;
		/** Search key matched against thread titles and the messages inside the threads. */
		search_key?: string;
	};
	'threads.mute': {
		/** The ID of the thread that needs to be muted. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#THREAD_CHAT_ID" target="_blank">THREAD_CHAT_ID</a> in the Glossary page. */
		thread_chat_id: string;
		/** Duration for which the chat stays muted.<br> <b>Format</b>: <code>int64</code><br> <b>Unit</b>: Minutes */
		interval?: number;
	};
	'threads.removeFollowersFrom': {
		/** Chat ID of the thread for which the list of followers needs to be removed To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#THREAD_CHAT_ID" target="_blank">THREAD_CHAT_ID</a> in the Glossary page. */
		thread_chat_id: string;
		/** List of user IDs to remove from followers of the thread.<br> <b>Maximum items</b>: <code>100</code><br> */
		user_ids: Array<string>;
	};
	'threads.sendMessageToExisting': {
		/** Chat ID of the thread where the message should be sent. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#THREAD_CHAT_ID" target="_blank">THREAD_CHAT_ID</a> in the Glossary page. */
		thread_chat_id: string;
		/** Use this parameter to send a message in a thread as a bot. Note that the bot should already be a participant in the channel. */
		bot_unique_name?: string;
		/** Text to post in the thread. Minimum length: 1 character. Maximum length: 5000 characters. For formatting options, see <a href="/cliq/help/restapi/v3/messageformat/#overview" target="_blank">Message Formatting</a>. */
		text: string;
		/** Optional. Message ID to reply to within the thread. */
		reply_to?: string;
		/** Optional. If true, posts the message in the parent chat as well. */
		post_in_parent?: boolean;
		/** Optional. If true, posts the message synchronously and returns the message ID. */
		sync_message?: boolean;
	};
	'threads.unmute': {
		/** The ID of the thread that needs to be unmuted. To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#THREAD_CHAT_ID" target="_blank">THREAD_CHAT_ID</a> in the Glossary page. */
		thread_chat_id: string;
	};
	'threads.updateState': {
		/** CHAT ID of the thread whose state is to be updated (closed or reopened). To learn how to retrieve this ID, see <a href="/cliq/help/restapi/v3/glossary/#THREAD_CHAT_ID" target="_blank">THREAD_CHAT_ID</a> in the Glossary page. */
		thread_chat_id: string;
		/** To use when the action is to be performed by a bot that is already a participant in the channel. */
		bot_unique_name?: string;
		/** Must be provided if the specified bot is from an extension. This parameter is to be used along with bot_unique_name.<br> <b>Maximum length</b>: <code>250</code> characters */
		appkey?: string;
		/** Action to update the thread state.<br> <b>Allowed values</b>:<br> <ul> <li>reopen - Reopen a closed thread.</li> <li>close - Close an open thread to prevent new messages from being added.</li> <li>follow - Follow the thread to receive notifications for new messages.</li> <li>unfollow - Unfollow… */
		action: string;
	};
};

export type ZohoCliqOperationOutputs = {
	'attachments.downloadFile': FileOutput;
	'attachments.edit': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'attachments.get': {
		/** Request path of the call. */
		url?: string | null;
		/** Type of the returned object. The value is <code>attachment</code>. */
		type?: string | null;
		data?: ZohoCliqAttachmentsAttachment | null;
	};
	'attachments.list': {
		/** Request path of the call. */
		url?: string | null;
		/** Type of the returned object. The value is <code>attachment</code>. */
		type?: string | null;
		data?: Array<ZohoCliqAttachmentsAttachment> | null;
		/** Cursor to fetch the next page. Present only when more results exist. */
		next_token?: string | null;
	};
	'attachments.upload': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'autoResponses.getAutoResponsesSettings': ZohoCliqAutoresponsesAutoResponsesSettings;
	'autoResponses.updateAutoResponsesSettings': ZohoCliqAutoresponsesAutoResponsesSettings;
	'bots.createHandlerFor': ZohoCliqBotsBotHandlerCreateResponse;
	'bots.createNew': ZohoCliqBotsBotCreateResponse;
	'bots.deleteHandlerFrom': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'bots.deleteSpecific': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'bots.getDetailsSpecific': ZohoCliqBotsBotGetResponse;
	'bots.getDetailsSpecificHandler': ZohoCliqBotsBotHandlerDetailsResponse;
	'bots.list': ZohoCliqBotsBotListResponse;
	'bots.listHandlerExecutions': {
		data?: Record<string, ZohoCliqJsonValue> | null;
	};
	'bots.listSubscribers': ZohoCliqBotsBotSubscribersResponse;
	'bots.sendIncomingWebhookMessage': ZohoCliqBotsBotIncomingWebhookResponse;
	'bots.sendMessage':
		| {
				/** ID of the chat in which the message was posted. */
				chat_id?: string | null;
				/** ID of the posted message. */
				message_id?: string | null;
		  }
		| {
				/** ZohoCliq accepted the call; it answered with no body. */ success: true;
		  };
	'bots.triggerCalls': ZohoCliqBotsBotCallResponse;
	'bots.updateExisting': ZohoCliqBotsBotUpdateResponse;
	'bots.updateHandlerFor': ZohoCliqBotsBotHandlerResponse;
	'channels.addBotTo': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'channels.addMembers': {
		/** Members that were added. */
		data?: Array<ZohoCliqChannelsV3ChannelMember> | null;
		/** Members that could not be added. */
		errors?: Array<ZohoCliqChannelsV3ChannelMemberError> | null;
	};
	'channels.bulkRemoveMembers': {
		/** Members that were removed. */
		data?: Array<ZohoCliqChannelsV3ChannelMember> | null;
		/** Members that could not be removed. */
		errors?: Array<ZohoCliqChannelsV3ChannelMemberError> | null;
	};
	'channels.bulkUpdateMemberRoles': {
		/** Members whose roles were updated. */
		data?: Array<{
			/** ZUID of the member. */
			user_id?: string | null;
			/** New role of the member. */
			role?: string | null;
		}> | null;
		/** Members whose roles could not be updated. */
		errors?: Array<ZohoCliqChannelsV3ChannelMemberError> | null;
	};
	'channels.changeStatus': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'channels.create': {
		/** Request path of the call. */
		url?: string | null;
		/** Type of the returned object. */
		type?: string | null;
		data?: ZohoCliqChannelsV3Channel | null;
	};
	'channels.delete': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'channels.getConfigurations': {
		/** Request path of the call. */
		url?: string | null;
		/** Type of the returned object. */
		type?: string | null;
		/** Configurations of the channel. */
		data?: {
			/** Unique ID of the channel. */
			channel_id?: string | null;
			/** Unique ID of the underlying chat. Omitted if null. */
			chat_id?: string | null;
			configurations?: ZohoCliqChannelsV3ChannelConfigurations | null;
		} | null;
	};
	'channels.getMyMembership': {
		/** Request path of the call. */
		url?: string | null;
		/** Type of the returned object. */
		type?: string | null;
		data?: ZohoCliqChannelsV3MyMembership | null;
	};
	'channels.getPermissions': {
		/** Request path of the call. */
		url?: string | null;
		/** Type of the returned object. */
		type?: string | null;
		/** Permissions of the channel. */
		data?: {
			/** Unique ID of the channel. */
			channel_id?: string | null;
			/** Unique ID of the underlying chat. Omitted if null. */
			chat_id?: string | null;
			permissions?: ZohoCliqChannelsV3ChannelPermissions | null;
		} | null;
	};
	'channels.getSpecific': {
		/** Request path of the call. */
		url?: string | null;
		/** Type of the returned object. */
		type?: string | null;
		data?: ZohoCliqChannelsV3Channel | null;
	};
	'channels.join': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'channels.leave': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'channels.list': {
		/** Request path of the call. */
		url?: string | null;
		/** Type of the returned object. */
		type?: string | null;
		/** Whether more results are available. */
		has_more?: boolean | null;
		/** Pagination cursor for the next page. */
		next_token?: string | null;
		/** Cursor for incremental or delta sync. */
		sync_token?: string | null;
		/** List of channels. */
		data?: Array<ZohoCliqChannelsV3Channel> | null;
	};
	'channels.listMembers': {
		/** Request path of the call. */
		url?: string | null;
		/** Type of the returned object. */
		type?: string | null;
		/** Members of the channel. */
		data?: Array<ZohoCliqChannelsV3ChannelMember> | null;
		/** Pagination details. */
		meta?: {
			/** Whether more results are available. */
			has_more?: boolean | null;
			/** Included only when more pages are available. */
			next_token?: string | null;
		} | null;
	};
	'channels.removeSingleMember': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'channels.updateConfigurations': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'channels.updateMembershipPreference': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'channels.updateMeta': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'channels.updatePermissions': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'channels.updateSingleMemberRole': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'chats.addMembersTo': {
		type?: string | null;
		data?: {
			chat_id?: string | null;
			added_user_ids?: Array<string> | null;
		} | null;
	};
	'chats.bulkUpdate': {
		type?: string | null;
		data?: Record<string, ZohoCliqJsonValue> | null;
	};
	'chats.create': {
		data?: ZohoCliqChatsV3Chat | null;
	};
	'chats.fork': {
		type?: string | null;
		data?: ZohoCliqChatsV3Chat | null;
	};
	'chats.get': {
		type?: string | null;
		data?: ZohoCliqChatsV3Chat | null;
	};
	'chats.getMembers': ZohoCliqChatsRetrieveChatMembers;
	'chats.leave': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'chats.list': {
		chats?: Array<ZohoCliqChatsV3Chat> | null;
	};
	'chats.listBySearch': {
		chats?: Array<ZohoCliqChatsV3Chat> | null;
	};
	'chats.mute': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'chats.removeMembersFrom': {
		type?: string | null;
		data?: {
			chat_id?: string | null;
			removed_user_ids?: Array<string> | null;
		} | null;
	};
	'chats.sendTypingActivity': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'chats.unmute': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'chats.update':
		| {
				type?: string | null;
				data?: {
					title?: string | null;
					chat_id?: string | null;
				} | null;
		  }
		| {
				/** ZohoCliq accepted the call; it answered with no body. */ success: true;
		  };
	'commands.createHandler': ZohoCliqSlashcommandsSlashCommandResponse;
	'commands.creatingExtension': ZohoCliqSlashcommandsSlashCommandResponse;
	'commands.deleteHandler': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'commands.deletingExtension': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'commands.editingExtension': ZohoCliqSlashcommandsSlashCommandResponse;
	'commands.get': ZohoCliqSlashcommandsSlashCommandResponse;
	'commands.getDetailsSpecificComm': ZohoCliqSlashcommandsSlashCommandResponse;
	'commands.getList': ZohoCliqSlashcommandsListAllSlashCommandsResponse;
	'commands.listSlashHandlerExecutions': {
		data?: Record<string, ZohoCliqJsonValue> | null;
	};
	'commands.updateHandler': ZohoCliqSlashcommandsSlashCommandResponse;
	'customEmail.createEmailConfig': {
		data?: {
			/** Display name of the custom email sender. */
			name?: string | null;
			/** Custom sender email address. */
			email_id?: string | null;
			/** CNAME record details of the sender domain. */
			cname_record?: {
				/** CNAME host to add in DNS. */
				host?: string | null;
				/** CNAME target, which is the parent certificate domain. */
				address?: string | null;
				/** Verification status of the CNAME record.<br> <b>Allowed values</b> <ul> <li><code>verified</code>: The record is verified.</li> <li><code>not_verified</code>: The record is not verified yet.</li> </ul> */
				status?: string | null;
			} | null;
			/** DKIM records of the sender domain, one for each key size. */
			dkim_records?: Array<{
				/** Key size of the DKIM record.<br> <b>Allowed values</b> <ul> <li><code>1024</code>: Uses a 1024-bit DKIM key.</li> <li><code>2048</code>: Uses a 2048-bit DKIM key.</li> </ul> */
				key_size?: number | null;
				/** DKIM TXT record host. */
				host?: string | null;
				/** DKIM TXT record value. */
				value?: string | null;
				/** Verification status of the DKIM record.<br> <b>Allowed values</b> <ul> <li><code>verified</code>: The record is verified.</li> <li><code>not_verified</code>: The record is not verified yet.</li> </ul> */
				status?: string | null;
			}> | null;
		} | null;
	};
	'customEmail.deleteEmailConfig': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'customEmail.getEmailConfig': {
		data?: {
			/** Display name of the custom email sender. */
			name?: string | null;
			/** Custom sender email address. */
			email_id?: string | null;
			/** CNAME record details of the sender domain. */
			cname_record?: {
				/** CNAME host to add in DNS. */
				host?: string | null;
				/** CNAME target, which is the parent certificate domain. */
				address?: string | null;
				/** Verification status of the CNAME record.<br> <b>Allowed values</b> <ul> <li><code>verified</code>: The record is verified.</li> <li><code>not_verified</code>: The record is not verified yet.</li> </ul> */
				status?: string | null;
			} | null;
			/** DKIM records of the sender domain, one for each key size. */
			dkim_records?: Array<{
				/** Key size of the DKIM record.<br> <b>Allowed values</b> <ul> <li><code>1024</code>: Uses a 1024-bit DKIM key.</li> <li><code>2048</code>: Uses a 2048-bit DKIM key.</li> </ul> */
				key_size?: number | null;
				/** DKIM TXT record host. */
				host?: string | null;
				/** DKIM TXT record value. */
				value?: string | null;
				/** Verification status of the DKIM record.<br> <b>Allowed values</b> <ul> <li><code>verified</code>: The record is verified.</li> <li><code>not_verified</code>: The record is not verified yet.</li> </ul> */
				status?: string | null;
			}> | null;
		} | null;
	};
	'customEmail.updateEmailConfig': {
		data?: {
			/** Display name of the custom email sender. */
			name?: string | null;
			/** Custom sender email address. */
			email_id?: string | null;
			/** CNAME record details of the sender domain. */
			cname_record?: {
				/** CNAME host to add in DNS. */
				host?: string | null;
				/** CNAME target, which is the parent certificate domain. */
				address?: string | null;
				/** Verification status of the CNAME record.<br> <b>Allowed values</b> <ul> <li><code>verified</code>: The record is verified.</li> <li><code>not_verified</code>: The record is not verified yet.</li> </ul> */
				status?: string | null;
			} | null;
			/** DKIM records of the sender domain, one for each key size. */
			dkim_records?: Array<{
				/** Key size of the DKIM record.<br> <b>Allowed values</b> <ul> <li><code>1024</code>: Uses a 1024-bit DKIM key.</li> <li><code>2048</code>: Uses a 2048-bit DKIM key.</li> </ul> */
				key_size?: number | null;
				/** DKIM TXT record host. */
				host?: string | null;
				/** DKIM TXT record value. */
				value?: string | null;
				/** Verification status of the DKIM record.<br> <b>Allowed values</b> <ul> <li><code>verified</code>: The record is verified.</li> <li><code>not_verified</code>: The record is not verified yet.</li> </ul> */
				status?: string | null;
			}> | null;
		} | null;
	};
	'datastores.addFields': ZohoCliqDatastoresDatastoreResponse;
	'datastores.creatingForOrg': ZohoCliqDatastoresDatastoreResponse;
	'datastores.delete': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'datastores.deleteFields': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'datastores.deleteRecordInStorage': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'datastores.deleteRecordsGivenIdsIn': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'datastores.edit': ZohoCliqDatastoresDatastoreResponse;
	'datastores.editFields': ZohoCliqDatastoresDatastoreResponse;
	'datastores.exportRecords': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'datastores.get': ZohoCliqDatastoresDatastoreResponse;
	'datastores.getList': ZohoCliqDatastoresDatastoreResponse;
	'datastores.getRecord': ZohoCliqDatastoresUpdaterecordResponse;
	'datastores.getRecords': ZohoCliqDatastoresListrecordsResponse;
	'datastores.insertRecordInStorage': {
		url?: string | null;
		type?: string | null;
		data?: {
			id?: string | null;
			empname?: string | null;
			empid?: string | null;
			isactive?: boolean | null;
			notes?: string | null;
			added_time?: string | null;
			modified_time?: string | null;
		} | null;
	};
	'datastores.updateRecordInStorage': ZohoCliqDatastoresUpdaterecordResponse;
	'datastores.updateRecordsInStorage': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'doNotDisturb.getDndPreferences': ZohoCliqDndsettingsDndPreferencesResponse;
	'doNotDisturb.updateDndPreferences': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'domains.createCustom': {
		data?: {
			/** The custom domain name. */
			url?: string | null;
			/** The status of the custom domain.<br> <b>Allowed values</b> <ul> <li><code>active</code>: The domain is verified and in use.</li> <li><code>inactive</code>: The domain is added but not verified, or it has been deactivated.</li> </ul> */
			status?: string | null;
			/** Indicates whether an SSL certificate is provisioned for the custom domain. */
			ssl_enabled?: boolean | null;
		} | null;
	};
	'domains.deleteCustom': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'domains.getCustom': {
		data?: {
			/** The custom domain name. */
			url?: string | null;
			/** The status of the custom domain.<br> <b>Allowed values</b> <ul> <li><code>active</code>: The domain is verified and in use.</li> <li><code>inactive</code>: The domain is added but not verified, or it has been deactivated.</li> </ul> */
			status?: string | null;
			/** Indicates whether an SSL certificate is provisioned for the custom domain. */
			ssl_enabled?: boolean | null;
			/** The domain that the CNAME record must point to. Returned only when you retrieve the custom domain. */
			parent_certificate_domain?: string | null;
			/** Domain verification details, returned when available. */
			verification_data?: Record<string, ZohoCliqJsonValue> | null;
		} | null;
		/** The original request URL. */
		url?: string | null;
	};
	'domains.updateCustom': {
		data?: {
			/** The custom domain name. */
			url?: string | null;
			/** The status of the custom domain.<br> <b>Allowed values</b> <ul> <li><code>active</code>: The domain is verified and in use.</li> <li><code>inactive</code>: The domain is added but not verified, or it has been deactivated.</li> </ul> */
			status?: string | null;
			/** Indicates whether an SSL certificate is provisioned for the custom domain. */
			ssl_enabled?: boolean | null;
		} | null;
	};
	'extensions.addOrUpdateProper': ZohoCliqExtensionsExtensionPropertiesUpdateResponse;
	'extensions.createHandler': ZohoCliqExtensionsExtensionHandlerCreateResponse;
	'extensions.deleteHandler': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'extensions.deleteProperty': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'extensions.getHandler': ZohoCliqExtensionsExtensionHandlerGetResponse;
	'extensions.getProperties': ZohoCliqExtensionsExtensionPropertiesGetResponse;
	'extensions.getProperty': ZohoCliqExtensionsExtensionPropertySingleResponse;
	'extensions.install': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'extensions.listHandlerExecutions': ZohoCliqExtensionsExtensionExecutionRecordResponse;
	'extensions.update': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'extensions.updateHandler': ZohoCliqExtensionsExtensionHandlerUpdateResponse;
	'folders.createPinCategory': ZohoCliqMypinsCreatePinCategoryResponse;
	'folders.deletePinCategory': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'folders.getPinCategories': ZohoCliqMypinsGetPinCategoriesResponse;
	'folders.pinChat': ZohoCliqMypinsPinChatResponse;
	'folders.removeChatsAcrossCategories': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'folders.unpinChat': ZohoCliqMypinsUnpinChatResponse;
	'folders.updatePinCategory': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'functions.createHandler': ZohoCliqFunctionsFunctionHandlerResponse;
	'functions.createNew': ZohoCliqFunctionsFunctionResponse;
	'functions.deleteHandler': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'functions.deleteSpecific': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'functions.getDetailsSpecificFunc': ZohoCliqFunctionsFunctionResponse;
	'functions.getHandler': ZohoCliqFunctionsFunctionHandlerDetailsResponse;
	'functions.list': ZohoCliqFunctionsFunctionListResponse;
	'functions.listHandlerExecutions': {
		data?: Record<string, ZohoCliqJsonValue> | null;
	};
	'functions.updateExisting': ZohoCliqFunctionsFunctionResponse;
	'functions.updateHandler': ZohoCliqFunctionsFunctionHandlerResponse;
	'keyboardShortcuts.deleteKeyboardShortcuts': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'keyboardShortcuts.fetchKeyboardShortcuts': ZohoCliqKeyboardshortcutsKeyboardShortcutsResponse;
	'keyboardShortcuts.updateKeyboardShortcuts': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'mentions.list': ZohoCliqMentionsGetMentionsResponse;
	'messageActions.createNewMessageAction': ZohoCliqMessageactionsMessageActionResponse;
	'messageActions.deleteSpecificMessageActi': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'messageActions.getDetailsSpecificMess': ZohoCliqMessageactionsMessageActionResponse;
	'messageActions.getMessageActionHandler': ZohoCliqMessageactionsMessageActionHandlerResponse;
	'messageActions.listMessageActionHandlerExecutions': {
		data?: Record<string, ZohoCliqJsonValue> | null;
	};
	'messageActions.listMessageActions': ZohoCliqMessageactionsMessageActionListItemsResponse;
	'messageActions.updateExistingMessageAct': ZohoCliqMessageactionsMessageActionUpdateResponse;
	'messageActions.updateMessageActionHandler': ZohoCliqMessageactionsUpdateMessageActionHandlerResponse;
	'messages.deleteMany': {
		type?: string | null;
		data?: Array<{
			id?: string | null;
			status?: string | null;
			error?: {
				code?: string | null;
				message?: string | null;
			} | null;
		}> | null;
	};
	'messages.edit': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'messages.forward': ZohoCliqMessagesForwardMessagesResponse;
	'messages.list': ZohoCliqMessagesSearchMessagesResponse;
	'messages.report': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'messages.send': ZohoCliqMessagesPostMessageInAChatResponse;
	'messages.sendToChannel':
		| {
				/** ID of the posted message. */
				message_id?: string | null;
		  }
		| {
				/** ZohoCliq accepted the call; it answered with no body. */ success: true;
		  };
	'messages.sendToNamedChannel':
		| {
				/** ID of the posted message. */
				message_id?: string | null;
		  }
		| {
				/** ZohoCliq accepted the call; it answered with no body. */ success: true;
		  };
	'mobileSettings.getMobileSettings': ZohoCliqMobilesettingsMobileSettingsResponse;
	'mobileSettings.updateMobileSettings': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'pins.addPinnedMessage': ZohoCliqPinmessagesAddPinnedMessageResponse;
	'pins.deletePinnedMessages': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'pins.getPinnedMessages':
		| ZohoCliqPinmessagesGetPinnedMessagesResponse
		| ZohoCliqPinmessagesGetPrimaryPinnedMessageResponse;
	'pins.reorderPinnedMessages': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'preferences.getUser': ZohoCliqUserpreferencesUserPreferencesResponse;
	'preferences.updateUser': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'reminders.batchEdit': Record<string, ZohoCliqJsonValue>;
	'reminders.getInChat': Record<string, ZohoCliqJsonValue>;
	'reminders.triggerNotification': Record<string, ZohoCliqJsonValue>;
	'reminders.updateStatus': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'scheduledMessages.bulkRescheduleScheduledMessages': Record<
		string,
		ZohoCliqJsonValue
	>;
	'scheduledMessages.deleteScheduledMessage': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'scheduledMessages.deleteScheduledMessagesInChat': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'scheduledMessages.editScheduledMessage': Record<string, ZohoCliqJsonValue>;
	'scheduledMessages.listScheduledMessages': Record<string, ZohoCliqJsonValue>;
	'scheduledMessages.listScheduledMessagesInChat': Record<
		string,
		ZohoCliqJsonValue
	>;
	'scheduledMessages.sendScheduledMessagesNow': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'schedulers.create': ZohoCliqSchedulersSchedulerResponse;
	'schedulers.delete': ZohoCliqSchedulersSchedulerDeleteResponse;
	'schedulers.disable': ZohoCliqSchedulersSchedulerStatusResponse;
	'schedulers.edit': ZohoCliqSchedulersSchedulerResponse;
	'schedulers.enable': ZohoCliqSchedulersSchedulerStatusResponse;
	'schedulers.get': ZohoCliqSchedulersSchedulerResponse;
	'schedulers.getDetailsSpecificSche': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'schedulers.list': ZohoCliqSchedulersSchedulerListResponse;
	'schedulers.listHandlerExecutions': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'schedulers.updateHandler': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'stars.listStarredMessages': {
		/** Array of starred messages. */
		star_messages?: Array<ZohoCliqStarsStarredMessage> | null;
		/** Opaque base64-encoded pagination token for the next page. Omitted if no more pages exist. */
		next_token?: string | null;
		/** Synchronization token for incremental updates. */
		sync_token?: string | null;
	};
	'stars.starMessage': ZohoCliqStarsStarMessageResponse;
	'stars.unstarMessage': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'tags.follow': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'tags.get': {
		/** Request path of the call. */
		url?: string | null;
		/** Type of the returned object. The value is <code>cliqtags</code>. */
		type?: string | null;
		data?: ZohoCliqTagsTag | null;
	};
	'tags.list': {
		/** Request path of the call. */
		url?: string | null;
		/** Type of the returned object. The value is <code>cliqtags</code>. */
		type?: string | null;
		/** Total number of hashtags. */
		total?: number | null;
		data?: Array<ZohoCliqTagsTag> | null;
		/** Cursor to fetch the next page. Present only when more hashtags exist. */
		next_token?: string | null;
	};
	'tags.unfollow': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'threads.addFollowersTo': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'threads.getDetails': {
		url?: string | null;
		type?: string | null;
		data?: ZohoCliqThreadsV3Thread | null;
	};
	'threads.getFollowers': ZohoCliqThreadsGetThreadFollowersResponse;
	'threads.getMainMessage': ZohoCliqThreadsGetMainMessageResponse;
	'threads.getMembers': ZohoCliqThreadsRetrieveChatMembers;
	'threads.getNonFollowers': ZohoCliqThreadsGetThreadFollowersResponse;
	'threads.joinFollow': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'threads.leave': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'threads.leaveUnfollow': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'threads.list': {
		data?: Record<string, ZohoCliqJsonValue> | null;
	};
	'threads.mute': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'threads.removeFollowersFrom': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'threads.sendMessageToExisting': ZohoCliqThreadsThreadCreationResponse;
	'threads.unmute': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
	'threads.updateState': {
		/** ZohoCliq accepted the call; it answered with no body. */
		success: true;
	};
};
