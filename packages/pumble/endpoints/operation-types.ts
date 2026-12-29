// Generated from Pumble's OpenAPI spec (https://pumble-api-keys.addons.marketplace.cake.com/api-docs/,
// fetched 2026-12-08); pumble-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type PumbleJsonValue =
	| null
	| boolean
	| number
	| string
	| PumbleJsonValue[]
	| { [key: string]: PumbleJsonValue | undefined };

export const PUMBLE_OPERATION_IDS = [
	'channels.addUsers',
	'channels.create',
	'channels.get',
	'channels.list',
	'channels.removeUser',
	'messages.delete',
	'messages.get',
	'messages.list',
	'messages.listReplies',
	'messages.reply',
	'messages.search',
	'messages.send',
	'messages.sendDirect',
	'messages.sendGroupDirect',
	'messages.update',
	'reactions.add',
	'reactions.remove',
	'scheduledMessages.create',
	'scheduledMessages.delete',
	'scheduledMessages.get',
	'scheduledMessages.list',
	'scheduledMessages.update',
	'userGroups.list',
	'users.list',
	'users.me',
	'users.setCustomStatus',
] as const;

export type PumbleOperationId = (typeof PUMBLE_OPERATION_IDS)[number];

export type PumbleChannel = {
	id?: string | null;
	workspaceId?: string | null;
	/** PUBLIC, PRIVATE, DIRECT or SELF. */
	channelType?: string | null;
	/** Empty for DIRECT and SELF channels. */
	name?: string | null;
	description?: string | null;
	creatorId?: string | null;
	addedById?: string | null;
	isMember?: boolean | null;
	isMuted?: boolean | null;
	isHidden?: boolean | null;
	isArchived?: boolean | null;
	isMain?: boolean | null;
	isInitial?: boolean | null;
	isPumbleBot?: boolean | null;
	isAddonBot?: boolean | null;
	timestamp?: string | null;
	timestampMilli?: number | null;
	lastMessageTimestamp?: string | null;
	lastMessageTimestampMilli?: number | null;
	lastMarkTimestamp?: string | null;
	lastMarkTimestampMilli?: number | null;
	sectionId?: string | null;
	managerIds?: Array<string> | null;
	postingPermissions?: Record<string, PumbleJsonValue> | null;
	postingPermissionsV2?: Record<string, PumbleJsonValue> | null;
	desktopNotificationPreferences?: string | null;
	mobileNotificationPreferences?: string | null;
	notifyAboutRepliesInThreads?: boolean | null;
};

export type PumbleChannelInfo = {
	channel?: PumbleChannel | null;
	/** Ids of the channel members. */
	users?: Array<string> | null;
	pinnedMessages?: Array<{
		workspaceUserId?: string | null;
		messageId?: string | null;
	}> | null;
};

export type PumbleCreatedChannel = {
	id?: string | null;
	name?: string | null;
};

export type PumbleCustomStatus = {
	/** Emoji code between colons, like :palm_tree:. */
	code?: string | null;
	/** Status text. */
	status?: string | null;
	/** never, min30, hour1, hour4, today, thisWeek or custom. */
	expiration?: string | null;
	/** When the status clears, in epoch milliseconds. */
	expiresAt?: number | null;
	showUntil?: boolean | null;
};

export type PumbleMessage = {
	id?: string | null;
	workspaceId?: string | null;
	channelId?: string | null;
	/** Id of the user who posted it. */
	author?: string | null;
	/** Id of the app that posted it, when an app did. */
	authorAppId?: string | null;
	text?: string | null;
	timestamp?: string | null;
	timestampMilli?: number | null;
	/** Empty for a plain message; joined_channel, welcome_message and the like for system messages. */
	subtype?: string | null;
	reactions?: Array<{
		user?: string | null;
		code?: string | null;
	}> | null;
	linkPreviews?: Array<Record<string, PumbleJsonValue>> | null;
	isFollowing?: boolean | null;
	threadRootInfo?: {
		repliesCount?: number | null;
		repliers?: Array<string> | null;
		lastReplyTimestamp?: string | null;
		lastReplyTimestampMilli?: number | null;
		lastMarkTimestamp?: string | null;
		lastMarkTimestampMilli?: number | null;
		isFollowing?: boolean | null;
	} | null;
	threadReplyInfo?: {
		rootId?: string | null;
		replySentToChannel?: boolean | null;
		rootText?: string | null;
	} | null;
	files?: Array<Record<string, PumbleJsonValue>> | null;
	deleted?: boolean | null;
	edited?: boolean | null;
	localId?: string | null;
	attachments?: Array<Record<string, PumbleJsonValue>> | null;
	sharedMessage?: Record<string, PumbleJsonValue> | null;
	savedTimestampMilli?: number | null;
	blocks?: Array<Record<string, PumbleJsonValue>> | null;
	/** Search results only: the blocks with the matches marked. */
	highlightedBlocks?: Array<Record<string, PumbleJsonValue>> | null;
	meta?: Record<string, PumbleJsonValue> | null;
	quote?: Record<string, PumbleJsonValue> | null;
};

export type PumbleMessagePage = {
	messages?: Array<PumbleMessage> | null;
	hasMoreBefore?: boolean | null;
	hasMoreAfter?: boolean | null;
};

export type PumbleMessageSearchPage = {
	content?: Array<PumbleMessage> | null;
	totalElements?: number | null;
	hasMore?: boolean | null;
};

export type PumblePostedMessage = {
	/** Id of the new message. */
	id?: string | null;
	/** Id of the channel it was posted to. */
	channelId?: string | null;
};

export type PumbleReactionStatus = {
	/** "ok" when Pumble applied the change. */
	status?: string | null;
};

export type PumbleScheduledMessage = {
	id?: string | null;
	workspaceId?: string | null;
	author?: string | null;
	channelId?: string | null;
	text?: string | null;
	/** When Pumble posts it, in epoch milliseconds. */
	sendAt?: number | null;
	files?: Array<Record<string, PumbleJsonValue>> | null;
	blocks?: Array<Record<string, PumbleJsonValue>> | null;
	attachments?: Array<Record<string, PumbleJsonValue>> | null;
	recurrence?: Record<string, PumbleJsonValue> | null;
	alsoSendToChannel?: boolean | null;
	threadRootId?: string | null;
	rootText?: string | null;
	quotedMessage?: Record<string, PumbleJsonValue> | null;
	linksToSkipUnfurl?: Array<string> | null;
};

export type PumbleScheduledMessagePage = {
	scheduledMessages?: Array<PumbleScheduledMessage> | null;
	hasMore?: boolean | null;
};

export type PumbleUser = {
	id?: string | null;
	email?: string | null;
	name?: string | null;
	workspaceId?: string | null;
	/** Workspace role, such as OWNER, ADMIN or USER. */
	role?: string | null;
	/** Account status, such as ACTIVATED. */
	status?: string | null;
	avatar?: {
		fullPath?: string | null;
		scaledPath?: string | null;
	} | null;
	timeZoneId?: string | null;
	automaticallyTimeZone?: boolean | null;
	title?: string | null;
	phone?: string | null;
	customStatus?: PumbleCustomStatus | null;
	invitedBy?: string | null;
	/** Epoch milliseconds; 0 when not set. */
	activeUntil?: number | null;
	isInvitationAccepted?: boolean | null;
	isPumbleBot?: boolean | null;
	isAddonBot?: boolean | null;
	broadcastWarningShownTs?: string | null;
	timeFormat?: number | null;
};

export type PumbleUserGroup = {
	id?: string | null;
	workspaceId?: string | null;
	createdBy?: string | null;
	disabled?: boolean | null;
	name?: string | null;
	/** The @handle that mentions the whole group. */
	handle?: string | null;
	description?: string | null;
	workspaceUserIds?: Array<string> | null;
};

export type PumbleOperationInputs = {
	'channels.addUsers': {
		/** Array of unique identifiers for the users to add. */
		userIds: Array<string>;
		/** The unique identifier for the channel where users will be added. */
		channelId: string;
	};
	'channels.create': {
		/** Channel name: letters, digits, spaces, _ and - (at most 80). */
		name: string;
		/** PUBLIC or PRIVATE. */
		type?: string;
		/** An optional description for the new channel. */
		description?: string;
	};
	'channels.get': {
		/** The channel id (from channels.list). Send channelId or channel. */
		channelId?: string;
		/** The channel name, when you do not have its id. Send channelId or channel. */
		channel?: string;
	};
	'channels.list': Record<string, never>;
	'channels.removeUser': {
		/** The unique identifier for the user to remove. */
		userId: string;
		/** The unique identifier for the channel from which the user will be removed. */
		channelId: string;
	};
	'messages.delete': {
		/** The unique identifier of the message to be deleted. */
		messageId: string;
		/** The channel id (from channels.list). Send channelId or channel. */
		channelId?: string;
		/** The channel name, when you do not have its id. Send channelId or channel. */
		channel?: string;
	};
	'messages.get': {
		/** The ID of the message to retrieve. */
		messageId: string;
		/** The channel id (from channels.list). Send channelId or channel. */
		channelId?: string;
		/** The channel name, when you do not have its id. Send channelId or channel. */
		channel?: string;
	};
	'messages.list': {
		/** The channel id (from channels.list). Send channelId or channel. */
		channelId?: string;
		/** The channel name, when you do not have its id. Send channelId or channel. */
		channel?: string;
		/** A message id to page from, read with strategy. */
		cursor?: string;
		/** Optional number of messages to fetch (limit). */
		limit?: number;
		/** Which side of cursor to read: BEFORE (default), AFTER or AROUND. */
		strategy?: 'BEFORE' | 'AFTER' | 'AROUND';
	};
	'messages.listReplies': {
		/** The unique identifier of the root message for which to fetch replies. */
		rootMessageId: string;
		/** The channel id (from channels.list). Send channelId or channel. */
		channelId?: string;
		/** The channel name, when you do not have its id. Send channelId or channel. */
		channel?: string;
		/** A message id to page from, read with strategy. */
		cursor?: string;
		/** Optional number of replies to fetch (limit). */
		limit?: number;
		/** Which side of cursor to read: BEFORE (default), AFTER or AROUND. */
		strategy?: 'BEFORE' | 'AFTER' | 'AROUND';
	};
	'messages.reply': {
		/** The channel name, when you do not have its id. Send channelId or channel. */
		channel?: string;
		/** The channel id (from channels.list). Send channelId or channel. */
		channelId?: string;
		/** The ID of the message to reply to. */
		messageId: string;
		/** The content of the reply message. */
		text: string;
		/** Whether the reply should be posted as a bot. Default is `false`. */
		asBot?: boolean;
	};
	'messages.search': {
		/** The text to search for within messages. At least one of `text`, `from`, or `in` is required. */
		text?: string;
		/** Array of user IDs whose messages should be searched (optional). */
		from?: Array<string>;
		/** Ids of the channels to search in (optional). */
		in?: Array<string>;
	};
	'messages.send': {
		/** The channel name, when you do not have its id. Send channelId or channel. */
		channel?: string;
		/** The channel id (from channels.list). Send channelId or channel. */
		channelId?: string;
		/** The content of the message to be sent. */
		text: string;
		/** Whether the message should be posted as a bot. Default is `false`. */
		asBot?: boolean;
	};
	'messages.sendDirect': {
		/** The ID of the user to send a message to. Provide this only if you already know the ID. */
		userId?: string;
		/** The e‑mail address of the user to send a message to. Provide this only if you do not have the ID. */
		email?: string;
		/** The message content. */
		text: string;
	};
	'messages.sendGroupDirect': {
		/** The list of user IDs that should receive the DM. Provide this only if you already know the IDs. */
		userIds?: Array<string>;
		/** The list of e‑mail addresses for the participants. Provide this only if you do not have the IDs. */
		emails?: Array<string>;
		/** The message content. */
		text: string;
	};
	'messages.update': {
		/** The unique identifier of the message to be edited. */
		messageId: string;
		/** The ID of the channel where the message is located. */
		channelId: string;
		/** The new text for the message. */
		text: string;
	};
	'reactions.add': {
		/** The unique identifier of the message to which the reaction will be added. */
		messageId: string;
		/** Emoji code between colons, like :thumbsup:. */
		reaction: string;
		/** Optional number that represents the skin tone of an emoji. Must be between 1 and 6. */
		skinTone?: number;
	};
	'reactions.remove': {
		/** The unique identifier of the message from which to remove the reaction. */
		messageId: string;
		/** The reaction code (emoji) to be removed. */
		reaction: string;
		/** Optional number that represents the skin tone of an emoji. Must be between 1 and 6. */
		skinTone?: number;
	};
	'scheduledMessages.create': {
		/** The channel id (from channels.list). */
		channelId: string;
		/** The message text. */
		text: string;
		/** When Pumble posts it. Epoch milliseconds (an ISO date is refused). */
		sendAt: number;
	};
	'scheduledMessages.delete': {
		/** The unique identifier of the scheduled message to delete. */
		scheduledMessageId: string;
	};
	'scheduledMessages.get': {
		/** The unique identifier of the scheduled message to fetch. */
		scheduledMessageId: string;
	};
	'scheduledMessages.list': {
		/** Optional. The ID of the channel to fetch scheduled messages from. */
		channelId?: string;
		/** The id of a scheduled message to page from. Paging was unreliable when tested; leave out limit to get the whole list. */
		cursor?: string;
		/** Optional number of scheduled messages to fetch (limit). */
		limit?: number;
	};
	'scheduledMessages.update': {
		/** The scheduled message id. */
		scheduledMessageId: string;
		/** The channel id; send the current one to keep it. */
		channelId: string;
		/** The new text (it replaces the old text). */
		text: string;
		/** When Pumble posts it. Epoch milliseconds (an ISO date is refused). */
		sendAt: number;
	};
	'userGroups.list': Record<string, never>;
	'users.list': Record<string, never>;
	'users.me': Record<string, never>;
	'users.setCustomStatus': {
		/** Emoji code between colons, like :palm_tree:. */
		code: string;
		/** Status text shown next to the emoji. */
		status?: string;
		/** When the status clears; custom uses expiresAt. */
		expiration?:
			| 'never'
			| 'min30'
			| 'hour1'
			| 'hour4'
			| 'today'
			| 'thisWeek'
			| 'custom';
		/** When the status clears, in epoch milliseconds. Pumble requires it whatever expiration says. */
		expiresAt: number;
	};
};

export type PumbleOperationOutputs = {
	'channels.addUsers':
		| Record<string, PumbleJsonValue>
		| {
				/** Pumble accepted the call; it answered with no body. */ success: true;
		  };
	'channels.create': PumbleCreatedChannel;
	'channels.get': PumbleChannelInfo;
	'channels.list': Array<PumbleChannelInfo>;
	'channels.removeUser':
		| Record<string, PumbleJsonValue>
		| {
				/** Pumble accepted the call; it answered with no body. */ success: true;
		  };
	'messages.delete': {
		/** Pumble accepted the call; it answered with no body. */
		success: true;
	};
	'messages.get': PumbleMessage;
	'messages.list': PumbleMessagePage;
	'messages.listReplies': Array<PumbleMessage>;
	'messages.reply': PumblePostedMessage;
	'messages.search': PumbleMessageSearchPage;
	'messages.send': PumblePostedMessage;
	'messages.sendDirect': PumblePostedMessage;
	'messages.sendGroupDirect': PumblePostedMessage;
	'messages.update': {
		/** Pumble accepted the call; it answered with no body. */
		success: true;
	};
	'reactions.add': PumbleReactionStatus;
	'reactions.remove': PumbleReactionStatus;
	'scheduledMessages.create': PumblePostedMessage;
	'scheduledMessages.delete': {
		/** Pumble accepted the call; it answered with no body. */
		success: true;
	};
	'scheduledMessages.get': PumbleScheduledMessage;
	'scheduledMessages.list': PumbleScheduledMessagePage;
	'scheduledMessages.update': PumbleScheduledMessage;
	'userGroups.list': Array<PumbleUserGroup>;
	'users.list': Array<PumbleUser>;
	'users.me': PumbleUser;
	'users.setCustomStatus': {
		/** Pumble accepted the call; it answered with no body. */
		success: true;
	};
};
