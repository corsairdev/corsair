// Generated from Google Discovery documents.
export type In_chat_AccessPermissionSetting = {
	principals?: Array<In_chat_Principal>;
};
export type In_chat_AccessPermissionSettings = {
	joinSpaceSetting?: In_chat_AccessPermissionSetting;
	discoverSpaceSetting?: In_chat_AccessPermissionSetting;
	viewSpaceMembershipSetting?: In_chat_AccessPermissionSetting;
};
export type In_chat_AccessSettings = {
	audience?: string;
	accessPermissionSettings?: In_chat_AccessPermissionSettings;
};
export type In_chat_AccessoryWidget = {
	buttonList?: In_chat_GoogleAppsCardV1ButtonList;
};
export type In_chat_ActionResponse = {
	url?: string;
	dialogAction?: In_chat_DialogAction;
	updatedWidget?: In_chat_UpdatedWidget;
	type?:
		| 'TYPE_UNSPECIFIED'
		| 'NEW_MESSAGE'
		| 'UPDATE_MESSAGE'
		| 'UPDATE_USER_MESSAGE_CARDS'
		| 'REQUEST_CONFIG'
		| 'DIALOG'
		| 'UPDATE_WIDGET';
};
export type In_chat_ActionStatus = {
	userFacingMessage?: string;
	statusCode?:
		| 'OK'
		| 'CANCELLED'
		| 'UNKNOWN'
		| 'INVALID_ARGUMENT'
		| 'DEADLINE_EXCEEDED'
		| 'NOT_FOUND'
		| 'ALREADY_EXISTS'
		| 'PERMISSION_DENIED'
		| 'UNAUTHENTICATED'
		| 'RESOURCE_EXHAUSTED'
		| 'FAILED_PRECONDITION'
		| 'ABORTED'
		| 'OUT_OF_RANGE'
		| 'UNIMPLEMENTED'
		| 'INTERNAL'
		| 'UNAVAILABLE'
		| 'DATA_LOSS';
};
export type In_chat_Attachment = {
	name?: string;
	attachmentDataRef?: In_chat_AttachmentDataRef;
};
export type In_chat_AttachmentDataRef = {
	attachmentUploadToken?: string;
	resourceName?: string;
};
export type In_chat_Audience = { name?: string };
export type In_chat_Card = { [key: string]: unknown };
export type In_chat_CardWithId = {
	card?: In_chat_GoogleAppsCardV1Card;
	cardId?: string;
};
export type In_chat_Citation = {
	id: string;
	citedSources?: Array<In_chat_CitedSource>;
};
export type In_chat_CitedSource = {
	title: string;
	footer?: In_chat_Footer;
	uri: string;
	snippet?: In_chat_Snippet;
};
export type In_chat_Color = {
	red?: number;
	blue?: number;
	alpha?: number;
	green?: number;
};
export type In_chat_CustomEmoji = {
	emojiName?: string;
	payload?: In_chat_CustomEmojiPayload;
	name?: string;
};
export type In_chat_CustomEmojiPayload = {
	fileContent: string;
	filename: string;
};
export type In_chat_CustomStatus = {
	emoji: In_chat_Emoji;
	expireTime?: string;
	text: string;
	ttl?: string;
};
export type In_chat_Dialog = { body?: In_chat_GoogleAppsCardV1Card };
export type In_chat_DialogAction = {
	dialog?: In_chat_Dialog;
	actionStatus?: In_chat_ActionStatus;
};
export type In_chat_Elements = {
	citations?: Array<In_chat_Citation>;
	citedSources?: Array<In_chat_CitedSource>;
};
export type In_chat_ElementsImage = { imageUri: string };
export type In_chat_Emoji = {
	unicode?: string;
	customEmoji?: In_chat_CustomEmoji;
};
export type In_chat_Footer = { text?: string };
export type In_chat_GoogleAppsCardV1Button = {
	icon?: In_chat_GoogleAppsCardV1Icon;
	altText?: string;
	color?: In_chat_Color;
	text?: string;
	disabled?: boolean;
	type?:
		| 'TYPE_UNSPECIFIED'
		| 'OUTLINED'
		| 'FILLED'
		| 'FILLED_TONAL'
		| 'BORDERLESS';
	onClick: In_chat_GoogleAppsCardV1OnClick;
};
export type In_chat_GoogleAppsCardV1ButtonList = {
	buttons?: Array<In_chat_GoogleAppsCardV1Button>;
};
export type In_chat_GoogleAppsCardV1Card = { [key: string]: unknown };
export type In_chat_GoogleAppsCardV1Icon = {
	altText?: string;
	imageType?: 'SQUARE' | 'CIRCLE';
	iconUrl?: string;
	knownIcon?: string;
	materialIcon?: In_chat_GoogleAppsCardV1MaterialIcon;
};
export type In_chat_GoogleAppsCardV1MaterialIcon = {
	grade?: number;
	weight?: number;
	name?: string;
	fill?: boolean;
};
export type In_chat_GoogleAppsCardV1OnClick = { [key: string]: unknown };
export type In_chat_GoogleAppsCardV1SelectionItem = {
	selected?: boolean;
	value?: string;
	bottomText?: string;
	text?: string;
	startIconUri?: string;
};
export type In_chat_GoogleChatV1Icon = {
	altText?: string;
	materialIcon?: In_chat_GoogleAppsCardV1MaterialIcon;
};
export type In_chat_Group = { name?: string };
export type In_chat_Membership = {
	name?: string;
	createTime?: string;
	deleteTime?: string;
	role?:
		| 'MEMBERSHIP_ROLE_UNSPECIFIED'
		| 'ROLE_MEMBER'
		| 'ROLE_MANAGER'
		| 'ROLE_ASSISTANT_MANAGER';
	member?: In_chat_User;
	groupMember?: In_chat_Group;
};
export type In_chat_PermissionSetting = {
	assistantManagersAllowed?: boolean;
	managersAllowed?: boolean;
	membersAllowed?: boolean;
};
export type In_chat_PermissionSettings = {
	modifySpaceDetails?: In_chat_PermissionSetting;
	manageMembersAndGroups?: In_chat_PermissionSetting;
	useAtMentionAll?: In_chat_PermissionSetting;
	manageWebhooks?: In_chat_PermissionSetting;
	replyMessages?: In_chat_PermissionSetting;
	manageApps?: In_chat_PermissionSetting;
	viewSpaceMembership?: In_chat_PermissionSetting;
	toggleHistory?: In_chat_PermissionSetting;
};
export type In_chat_Principal = { audience?: In_chat_Audience };
export type In_chat_QuotedMessageMetadata = {
	lastUpdateTime: string;
	name: string;
	quoteType?: 'QUOTE_TYPE_UNSPECIFIED' | 'REPLY' | 'FORWARD';
};
export type In_chat_SelectionItems = {
	items?: Array<In_chat_GoogleAppsCardV1SelectionItem>;
};
export type In_chat_Snippet = {
	imagePreview?: In_chat_ElementsImage;
	text?: string;
};
export type In_chat_Space = {
	spaceHistoryState?:
		| 'HISTORY_STATE_UNSPECIFIED'
		| 'HISTORY_OFF'
		| 'HISTORY_ON';
	displayName?: string;
	customer?: string;
	singleUserBotDm?: boolean;
	permissionSettings?: In_chat_PermissionSettings;
	importMode?: boolean;
	predefinedPermissionSettings?:
		| 'PREDEFINED_PERMISSION_SETTINGS_UNSPECIFIED'
		| 'COLLABORATION_SPACE'
		| 'ANNOUNCEMENT_SPACE';
	spaceType?:
		| 'SPACE_TYPE_UNSPECIFIED'
		| 'SPACE'
		| 'GROUP_CHAT'
		| 'DIRECT_MESSAGE';
	createTime?: string;
	accessSettings?: In_chat_AccessSettings;
	externalUserAllowed?: boolean;
	spaceDetails?: In_chat_SpaceDetails;
	name?: string;
};
export type In_chat_SpaceDetails = {
	description?: string;
	guidelines?: string;
};
export type In_chat_Thread = {
	threadKey?: string;
	threadMetadata?: In_chat_ThreadMetadata;
	name?: string;
};
export type In_chat_ThreadMetadata = {
	title?: string;
	icon?: In_chat_GoogleChatV1Icon;
};
export type In_chat_UpdatedWidget = {
	widget?: string;
	suggestions?: In_chat_SelectionItems;
};
export type In_chat_User = {
	domainId?: string;
	name?: string;
	type?: 'TYPE_UNSPECIFIED' | 'HUMAN' | 'BOT';
};
export type In_workspaceevents_DriveOptions = { includeDescendants?: boolean };
export type In_workspaceevents_NotificationEndpoint = { pubsubTopic?: string };
export type In_workspaceevents_PayloadOptions = {
	includeResource?: boolean;
	fieldMask?: string;
};

export type GoogleChatEndpointInputs = {
	'availability.get': { name: string };
	'availability.markAsActive': {
		name: string;
		body: { expireTime?: string; ttl?: string };
	};
	'availability.markAsAway': { name: string; body?: Record<string, never> };
	'availability.markAsDoNotDisturb': {
		name: string;
		body: { expireTime?: string; ttl?: string };
	};
	'availability.update': {
		name: string;
		updateMask: string;
		body: { customStatus?: In_chat_CustomStatus; name?: string };
	};
	'customEmojis.create': {
		body: {
			emojiName?: string;
			payload?: In_chat_CustomEmojiPayload;
			name?: string;
		};
	};
	'customEmojis.delete': { name: string };
	'customEmojis.get': { name: string };
	'customEmojis.list': {
		filter?: string;
		pageToken?: string;
		pageSize?: number;
	};
	'media.download': { resourceName: string };
	'media.upload': {
		parent: string;
		body: { filename: string };
		file: { base64: string; contentType?: string };
	};
	'members.create': {
		useAdminAccess?: boolean;
		parent: string;
		body: {
			name?: string;
			createTime?: string;
			deleteTime?: string;
			role?:
				| 'MEMBERSHIP_ROLE_UNSPECIFIED'
				| 'ROLE_MEMBER'
				| 'ROLE_MANAGER'
				| 'ROLE_ASSISTANT_MANAGER';
			member?: In_chat_User;
			groupMember?: In_chat_Group;
		};
	};
	'members.delete': { useAdminAccess?: boolean; name: string };
	'members.get': { name: string; useAdminAccess?: boolean };
	'members.list': {
		pageSize?: number;
		showInvited?: boolean;
		showGroups?: boolean;
		parent: string;
		filter?: string;
		pageToken?: string;
		useAdminAccess?: boolean;
	};
	'members.update': {
		useAdminAccess?: boolean;
		updateMask: string;
		name: string;
		body: {
			name?: string;
			createTime?: string;
			deleteTime?: string;
			role?:
				| 'MEMBERSHIP_ROLE_UNSPECIFIED'
				| 'ROLE_MEMBER'
				| 'ROLE_MANAGER'
				| 'ROLE_ASSISTANT_MANAGER';
			member?: In_chat_User;
			groupMember?: In_chat_Group;
		};
	};
	'messagePins.create': {
		parent: string;
		body: { message: string; name?: string };
	};
	'messagePins.delete': { name: string };
	'messagePins.list': { parent: string; pageSize?: number; pageToken?: string };
	'messages.create': {
		requestId?: string;
		messageReplyOption?:
			| 'MESSAGE_REPLY_OPTION_UNSPECIFIED'
			| 'REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD'
			| 'REPLY_MESSAGE_OR_FAIL';
		'createMessageNotificationOptions.notificationType'?:
			| 'NOTIFICATION_TYPE_NONE'
			| 'NOTIFICATION_TYPE_FORCE_NOTIFY'
			| 'NOTIFICATION_TYPE_SILENT';
		parent: string;
		threadKey?: string;
		messageId?: string;
		body: {
			cards?: Array<In_chat_Card>;
			quotedMessageMetadata?: In_chat_QuotedMessageMetadata;
			elements?: In_chat_Elements;
			clientAssignedMessageId?: string;
			attachment?: Array<In_chat_Attachment>;
			accessoryWidgets?: Array<In_chat_AccessoryWidget>;
			thread?: In_chat_Thread;
			markupSyntax?:
				| 'MARKUP_SYNTAX_UNSPECIFIED'
				| 'MARKUP_SYNTAX_CHAT'
				| 'MARKUP_SYNTAX_MARKDOWN';
			text?: string;
			actionResponse?: In_chat_ActionResponse;
			cardsV2?: Array<In_chat_CardWithId>;
			fallbackText?: string;
			createTime?: string;
			name?: string;
			privateMessageViewer?: In_chat_User;
		};
	};
	'messages.delete': { name: string; force?: boolean };
	'messages.get': {
		markupSyntax?:
			| 'MARKUP_SYNTAX_UNSPECIFIED'
			| 'MARKUP_SYNTAX_CHAT'
			| 'MARKUP_SYNTAX_MARKDOWN';
		name: string;
	};
	'messages.list': {
		pageSize?: number;
		markupSyntax?:
			| 'MARKUP_SYNTAX_UNSPECIFIED'
			| 'MARKUP_SYNTAX_CHAT'
			| 'MARKUP_SYNTAX_MARKDOWN';
		parent: string;
		filter?: string;
		showDeleted?: boolean;
		orderBy?: string;
		pageToken?: string;
	};
	'messages.replace': {
		name: string;
		allowMissing?: boolean;
		updateMask: string;
		body: {
			cards?: Array<In_chat_Card>;
			quotedMessageMetadata?: In_chat_QuotedMessageMetadata;
			elements?: In_chat_Elements;
			clientAssignedMessageId?: string;
			attachment?: Array<In_chat_Attachment>;
			accessoryWidgets?: Array<In_chat_AccessoryWidget>;
			thread?: In_chat_Thread;
			markupSyntax?:
				| 'MARKUP_SYNTAX_UNSPECIFIED'
				| 'MARKUP_SYNTAX_CHAT'
				| 'MARKUP_SYNTAX_MARKDOWN';
			text?: string;
			actionResponse?: In_chat_ActionResponse;
			cardsV2?: Array<In_chat_CardWithId>;
			fallbackText?: string;
			createTime?: string;
			name?: string;
			privateMessageViewer?: In_chat_User;
		};
	};
	'messages.search': {
		parent: string;
		body: {
			pageSize?: number;
			filter: string;
			pageToken?: string;
			markupSyntax?:
				| 'MARKUP_SYNTAX_UNSPECIFIED'
				| 'MARKUP_SYNTAX_CHAT'
				| 'MARKUP_SYNTAX_MARKDOWN';
			orderBy?: string;
			view?:
				| 'SEARCH_MESSAGES_VIEW_UNSPECIFIED'
				| 'SEARCH_MESSAGES_VIEW_BASIC'
				| 'SEARCH_MESSAGES_VIEW_FULL';
		};
	};
	'messages.update': {
		updateMask: string;
		allowMissing?: boolean;
		name: string;
		body: {
			cards?: Array<In_chat_Card>;
			quotedMessageMetadata?: In_chat_QuotedMessageMetadata;
			elements?: In_chat_Elements;
			clientAssignedMessageId?: string;
			attachment?: Array<In_chat_Attachment>;
			accessoryWidgets?: Array<In_chat_AccessoryWidget>;
			thread?: In_chat_Thread;
			markupSyntax?:
				| 'MARKUP_SYNTAX_UNSPECIFIED'
				| 'MARKUP_SYNTAX_CHAT'
				| 'MARKUP_SYNTAX_MARKDOWN';
			text?: string;
			actionResponse?: In_chat_ActionResponse;
			cardsV2?: Array<In_chat_CardWithId>;
			fallbackText?: string;
			createTime?: string;
			name?: string;
			privateMessageViewer?: In_chat_User;
		};
	};
	'notificationSettings.get': { name: string };
	'notificationSettings.update': {
		name: string;
		updateMask: string;
		body: {
			notificationSetting?:
				| 'NOTIFICATION_SETTING_UNSPECIFIED'
				| 'ALL'
				| 'MAIN_CONVERSATIONS'
				| 'FOR_YOU'
				| 'OFF';
			muteSetting?: 'MUTE_SETTING_UNSPECIFIED' | 'UNMUTED' | 'MUTED';
			name?: string;
		};
	};
	'operations.get': { name: string };
	'reactions.create': {
		parent: string;
		body: { name?: string; emoji: In_chat_Emoji };
	};
	'reactions.delete': { name: string };
	'reactions.list': {
		parent: string;
		filter?: string;
		pageToken?: string;
		pageSize?: number;
	};
	'readState.getSpace': { name: string };
	'readState.getThread': { name: string };
	'readState.updateSpace': {
		name: string;
		updateMask: string;
		body: { lastReadTime?: string; name?: string };
	};
	'readState.updateThread': {
		updateMask: string;
		name: string;
		body: { lastReadTime?: string; name?: string };
	};
	'sections.create': {
		parent: string;
		body: {
			name?: string;
			type:
				| 'SECTION_TYPE_UNSPECIFIED'
				| 'CUSTOM_SECTION'
				| 'DEFAULT_DIRECT_MESSAGES'
				| 'DEFAULT_SPACES'
				| 'DEFAULT_APPS';
			displayName?: string;
		};
	};
	'sections.delete': { name: string };
	'sections.list': { pageToken?: string; pageSize?: number; parent: string };
	'sections.listItems': {
		pageToken?: string;
		parent: string;
		filter?: string;
		pageSize?: number;
	};
	'sections.moveItem': { name: string; body: { targetSection: string } };
	'sections.position': {
		name: string;
		body: {
			sortOrder?: number;
			relativePosition?: 'POSITION_UNSPECIFIED' | 'START' | 'END';
		};
	};
	'sections.update': {
		updateMask: string;
		name: string;
		body: {
			name?: string;
			type:
				| 'SECTION_TYPE_UNSPECIFIED'
				| 'CUSTOM_SECTION'
				| 'DEFAULT_DIRECT_MESSAGES'
				| 'DEFAULT_SPACES'
				| 'DEFAULT_APPS';
			displayName?: string;
		};
	};
	'spaceEvents.get': { name: string };
	'spaceEvents.list': {
		parent: string;
		filter: string;
		pageToken?: string;
		pageSize?: number;
	};
	'spaces.create': {
		requestId?: string;
		body: {
			spaceHistoryState?:
				| 'HISTORY_STATE_UNSPECIFIED'
				| 'HISTORY_OFF'
				| 'HISTORY_ON';
			displayName?: string;
			customer?: string;
			singleUserBotDm?: boolean;
			permissionSettings?: In_chat_PermissionSettings;
			importMode?: boolean;
			predefinedPermissionSettings?:
				| 'PREDEFINED_PERMISSION_SETTINGS_UNSPECIFIED'
				| 'COLLABORATION_SPACE'
				| 'ANNOUNCEMENT_SPACE';
			spaceType?:
				| 'SPACE_TYPE_UNSPECIFIED'
				| 'SPACE'
				| 'GROUP_CHAT'
				| 'DIRECT_MESSAGE';
			createTime?: string;
			accessSettings?: In_chat_AccessSettings;
			externalUserAllowed?: boolean;
			spaceDetails?: In_chat_SpaceDetails;
			name?: string;
		};
	};
	'spaces.delete': { useAdminAccess?: boolean; name: string };
	'spaces.findDirectMessage': { name: string };
	'spaces.findGroupChats': {
		spaceView?:
			| 'SPACE_VIEW_UNSPECIFIED'
			| 'SPACE_VIEW_RESOURCE_NAME_ONLY'
			| 'SPACE_VIEW_EXPANDED';
		pageSize?: number;
		users?: Array<string>;
		pageToken?: string;
	};
	'spaces.get': { name: string; useAdminAccess?: boolean };
	'spaces.list': { pageToken?: string; filter?: string; pageSize?: number };
	'spaces.search': {
		pageSize?: number;
		query: string;
		orderBy?: string;
		useAdminAccess?: boolean;
		pageToken?: string;
	};
	'spaces.setup': {
		body: {
			space: In_chat_Space;
			requestId?: string;
			memberships?: Array<In_chat_Membership>;
		};
	};
	'spaces.update': {
		name: string;
		updateMask: string;
		useAdminAccess?: boolean;
		body: {
			spaceHistoryState?:
				| 'HISTORY_STATE_UNSPECIFIED'
				| 'HISTORY_OFF'
				| 'HISTORY_ON';
			displayName?: string;
			customer?: string;
			singleUserBotDm?: boolean;
			permissionSettings?: In_chat_PermissionSettings;
			importMode?: boolean;
			predefinedPermissionSettings?:
				| 'PREDEFINED_PERMISSION_SETTINGS_UNSPECIFIED'
				| 'COLLABORATION_SPACE'
				| 'ANNOUNCEMENT_SPACE';
			spaceType?:
				| 'SPACE_TYPE_UNSPECIFIED'
				| 'SPACE'
				| 'GROUP_CHAT'
				| 'DIRECT_MESSAGE';
			createTime?: string;
			accessSettings?: In_chat_AccessSettings;
			externalUserAllowed?: boolean;
			spaceDetails?: In_chat_SpaceDetails;
			name?: string;
		};
	};
	'subscriptions.create': {
		validateOnly?: boolean;
		body: {
			driveOptions?: In_workspaceevents_DriveOptions;
			eventTypes: Array<string>;
			targetResource: string;
			etag?: string;
			payloadOptions?: In_workspaceevents_PayloadOptions;
			expireTime?: string;
			notificationEndpoint: In_workspaceevents_NotificationEndpoint;
			name?: string;
			ttl?: string;
		};
	};
	'subscriptions.delete': {
		name: string;
		etag?: string;
		validateOnly?: boolean;
		allowMissing?: boolean;
	};
	'subscriptions.get': { name: string };
	'subscriptions.list': {
		filter: string;
		pageSize?: number;
		pageToken?: string;
	};
	'subscriptions.reactivate': { name: string; body?: Record<string, never> };
	'subscriptions.update': {
		updateMask?: string;
		name: string;
		validateOnly?: boolean;
		body: {
			driveOptions?: In_workspaceevents_DriveOptions;
			eventTypes: Array<string>;
			targetResource: string;
			etag?: string;
			payloadOptions?: In_workspaceevents_PayloadOptions;
			expireTime?: string;
			notificationEndpoint: In_workspaceevents_NotificationEndpoint;
			name?: string;
			ttl?: string;
		};
	};
};

export type Out_chat_AccessPermissionSetting = {
	principals?: Array<Out_chat_Principal | null> | null;
	[key: string]: unknown;
};
export type Out_chat_AccessPermissionSettings = {
	joinSpaceSetting?: Out_chat_AccessPermissionSetting | null;
	discoverSpaceSetting?: Out_chat_AccessPermissionSetting | null;
	viewSpaceMembershipSetting?: Out_chat_AccessPermissionSetting | null;
	[key: string]: unknown;
};
export type Out_chat_AccessSettings = {
	audience?: string | null;
	accessPermissionSettings?: Out_chat_AccessPermissionSettings | null;
	accessState?: string | null;
	[key: string]: unknown;
};
export type Out_chat_AccessoryWidget = {
	buttonList?: Out_chat_GoogleAppsCardV1ButtonList | null;
	[key: string]: unknown;
};
export type Out_chat_ActionResponse = {
	url?: string | null;
	dialogAction?: Out_chat_DialogAction | null;
	updatedWidget?: Out_chat_UpdatedWidget | null;
	type?: string | null;
	[key: string]: unknown;
};
export type Out_chat_ActionStatus = {
	userFacingMessage?: string | null;
	statusCode?: string | null;
	[key: string]: unknown;
};
export type Out_chat_Annotation = {
	startIndex?: number | null;
	richLinkMetadata?: Out_chat_RichLinkMetadata | null;
	slashCommand?: Out_chat_SlashCommandMetadata | null;
	type?: string | null;
	length?: number | null;
	customEmojiMetadata?: Out_chat_CustomEmojiMetadata | null;
	userMention?: Out_chat_UserMentionMetadata | null;
	[key: string]: unknown;
};
export type Out_chat_AttachedGif = {
	uri?: string | null;
	[key: string]: unknown;
};
export type Out_chat_Attachment = {
	downloadUri?: string | null;
	contentName?: string | null;
	name?: string | null;
	source?: string | null;
	contentType?: string | null;
	attachmentDataRef?: Out_chat_AttachmentDataRef | null;
	driveDataRef?: Out_chat_DriveDataRef | null;
	thumbnailUri?: string | null;
	[key: string]: unknown;
};
export type Out_chat_AttachmentDataRef = {
	attachmentUploadToken?: string | null;
	resourceName?: string | null;
	[key: string]: unknown;
};
export type Out_chat_Audience = {
	name?: string | null;
	[key: string]: unknown;
};
export type Out_chat_Availability = {
	doNotDisturbMetadata?: Out_chat_DoNotDisturbMetadata | null;
	state?: string | null;
	customStatus?: Out_chat_CustomStatus | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_chat_CalendarEventLinkData = {
	calendarId?: string | null;
	eventId?: string | null;
	[key: string]: unknown;
};
export type Out_chat_Card = { [key: string]: unknown };
export type Out_chat_CardWithId = {
	card?: Out_chat_GoogleAppsCardV1Card | null;
	cardId?: string | null;
	ownerUser?: Out_chat_User | null;
	[key: string]: unknown;
};
export type Out_chat_ChatSpaceLinkData = {
	space?: string | null;
	message?: string | null;
	thread?: string | null;
	[key: string]: unknown;
};
export type Out_chat_Citation = {
	id?: string | null;
	citedSources?: Array<Out_chat_CitedSource | null> | null;
	[key: string]: unknown;
};
export type Out_chat_CitedSource = {
	title?: string | null;
	footer?: Out_chat_Footer | null;
	uri?: string | null;
	snippet?: Out_chat_Snippet | null;
	[key: string]: unknown;
};
export type Out_chat_Color = {
	red?: number | null;
	blue?: number | null;
	alpha?: number | null;
	green?: number | null;
	[key: string]: unknown;
};
export type Out_chat_CustomEmoji = {
	temporaryImageUri?: string | null;
	emojiName?: string | null;
	payload?: Out_chat_CustomEmojiPayload | null;
	uid?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_chat_CustomEmojiMetadata = {
	customEmoji?: Out_chat_CustomEmoji | null;
	[key: string]: unknown;
};
export type Out_chat_CustomEmojiPayload = {
	fileContent?: string | null;
	filename?: string | null;
	[key: string]: unknown;
};
export type Out_chat_CustomStatus = {
	emoji?: Out_chat_Emoji | null;
	expireTime?: string | null;
	text?: string | null;
	ttl?: string | null;
	[key: string]: unknown;
};
export type Out_chat_DeletionMetadata = {
	deletionType?: string | null;
	[key: string]: unknown;
};
export type Out_chat_Dialog = {
	body?: Out_chat_GoogleAppsCardV1Card | null;
	[key: string]: unknown;
};
export type Out_chat_DialogAction = {
	dialog?: Out_chat_Dialog | null;
	actionStatus?: Out_chat_ActionStatus | null;
	[key: string]: unknown;
};
export type Out_chat_DoNotDisturbMetadata = {
	expirationTime?: string | null;
	[key: string]: unknown;
};
export type Out_chat_DriveDataRef = {
	driveFileId?: string | null;
	[key: string]: unknown;
};
export type Out_chat_DriveLinkData = {
	driveDataRef?: Out_chat_DriveDataRef | null;
	mimeType?: string | null;
	[key: string]: unknown;
};
export type Out_chat_Elements = {
	citations?: Array<Out_chat_Citation | null> | null;
	citedSources?: Array<Out_chat_CitedSource | null> | null;
	[key: string]: unknown;
};
export type Out_chat_ElementsImage = {
	imageUri?: string | null;
	[key: string]: unknown;
};
export type Out_chat_Emoji = {
	unicode?: string | null;
	customEmoji?: Out_chat_CustomEmoji | null;
	[key: string]: unknown;
};
export type Out_chat_EmojiReactionSummary = {
	emoji?: Out_chat_Emoji | null;
	reactionCount?: number | null;
	[key: string]: unknown;
};
export type Out_chat_Empty = { [key: string]: unknown };
export type Out_chat_FindGroupChatsResponse = {
	nextPageToken?: string | null;
	spaces?: Array<Out_chat_Space | null> | null;
	[key: string]: unknown;
};
export type Out_chat_Footer = { text?: string | null; [key: string]: unknown };
export type Out_chat_ForwardedMetadata = {
	space?: string | null;
	spaceDisplayName?: string | null;
	[key: string]: unknown;
};
export type Out_chat_GoogleAppsCardV1Button = {
	icon?: Out_chat_GoogleAppsCardV1Icon | null;
	altText?: string | null;
	color?: Out_chat_Color | null;
	text?: string | null;
	disabled?: boolean | null;
	type?: string | null;
	onClick?: Out_chat_GoogleAppsCardV1OnClick | null;
	[key: string]: unknown;
};
export type Out_chat_GoogleAppsCardV1ButtonList = {
	buttons?: Array<Out_chat_GoogleAppsCardV1Button | null> | null;
	[key: string]: unknown;
};
export type Out_chat_GoogleAppsCardV1Card = { [key: string]: unknown };
export type Out_chat_GoogleAppsCardV1Icon = {
	altText?: string | null;
	imageType?: string | null;
	iconUrl?: string | null;
	knownIcon?: string | null;
	materialIcon?: Out_chat_GoogleAppsCardV1MaterialIcon | null;
	[key: string]: unknown;
};
export type Out_chat_GoogleAppsCardV1MaterialIcon = {
	grade?: number | null;
	weight?: number | null;
	name?: string | null;
	fill?: boolean | null;
	[key: string]: unknown;
};
export type Out_chat_GoogleAppsCardV1OnClick = { [key: string]: unknown };
export type Out_chat_GoogleAppsCardV1SelectionItem = {
	selected?: boolean | null;
	value?: string | null;
	bottomText?: string | null;
	text?: string | null;
	startIconUri?: string | null;
	[key: string]: unknown;
};
export type Out_chat_GoogleChatV1Icon = {
	altText?: string | null;
	materialIcon?: Out_chat_GoogleAppsCardV1MaterialIcon | null;
	[key: string]: unknown;
};
export type Out_chat_GoogleChatV1Section = {
	sortOrder?: number | null;
	name?: string | null;
	type?: string | null;
	displayName?: string | null;
	[key: string]: unknown;
};
export type Out_chat_Group = { name?: string | null; [key: string]: unknown };
export type Out_chat_ListCustomEmojisResponse = {
	customEmojis?: Array<Out_chat_CustomEmoji | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_chat_ListMembershipsResponse = {
	memberships?: Array<Out_chat_Membership | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_chat_ListMessagePinsResponse = {
	messagePins?: Array<Out_chat_MessagePin | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_chat_ListMessagesResponse = {
	messages?: Array<Out_chat_Message | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_chat_ListReactionsResponse = {
	nextPageToken?: string | null;
	reactions?: Array<Out_chat_Reaction | null> | null;
	[key: string]: unknown;
};
export type Out_chat_ListSectionItemsResponse = {
	nextPageToken?: string | null;
	sectionItems?: Array<Out_chat_SectionItem | null> | null;
	[key: string]: unknown;
};
export type Out_chat_ListSectionsResponse = {
	sections?: Array<Out_chat_GoogleChatV1Section | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_chat_ListSpaceEventsResponse = {
	spaceEvents?: Array<Out_chat_SpaceEvent | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_chat_ListSpacesResponse = {
	spaces?: Array<Out_chat_Space | null> | null;
	nextPageToken?: string | null;
	[key: string]: unknown;
};
export type Out_chat_MatchedUrl = {
	url?: string | null;
	[key: string]: unknown;
};
export type Out_chat_MeetSpaceLinkData = {
	type?: string | null;
	meetingCode?: string | null;
	huddleStatus?: string | null;
	[key: string]: unknown;
};
export type Out_chat_Membership = {
	name?: string | null;
	state?: string | null;
	createTime?: string | null;
	deleteTime?: string | null;
	affiliation?: string | null;
	role?: string | null;
	member?: Out_chat_User | null;
	groupMember?: Out_chat_Group | null;
	[key: string]: unknown;
};
export type Out_chat_MembershipBatchCreatedEventData = {
	memberships?: Array<Out_chat_MembershipCreatedEventData | null> | null;
	[key: string]: unknown;
};
export type Out_chat_MembershipBatchDeletedEventData = {
	memberships?: Array<Out_chat_MembershipDeletedEventData | null> | null;
	[key: string]: unknown;
};
export type Out_chat_MembershipBatchUpdatedEventData = {
	memberships?: Array<Out_chat_MembershipUpdatedEventData | null> | null;
	[key: string]: unknown;
};
export type Out_chat_MembershipCount = {
	joinedDirectHumanUserCount?: number | null;
	joinedGroupCount?: number | null;
	[key: string]: unknown;
};
export type Out_chat_MembershipCreatedEventData = {
	membership?: Out_chat_Membership | null;
	[key: string]: unknown;
};
export type Out_chat_MembershipDeletedEventData = {
	membership?: Out_chat_Membership | null;
	[key: string]: unknown;
};
export type Out_chat_MembershipUpdatedEventData = {
	membership?: Out_chat_Membership | null;
	[key: string]: unknown;
};
export type Out_chat_Message = {
	space?: Out_chat_Space | null;
	cards?: Array<Out_chat_Card | null> | null;
	quotedMessageMetadata?: Out_chat_QuotedMessageMetadata | null;
	elements?: Out_chat_Elements | null;
	clientAssignedMessageId?: string | null;
	slashCommand?: Out_chat_SlashCommand | null;
	attachment?: Array<Out_chat_Attachment | null> | null;
	accessoryWidgets?: Array<Out_chat_AccessoryWidget | null> | null;
	annotations?: Array<Out_chat_Annotation | null> | null;
	thread?: Out_chat_Thread | null;
	markupSyntax?: string | null;
	matchedUrl?: Out_chat_MatchedUrl | null;
	deleteTime?: string | null;
	sender?: Out_chat_User | null;
	attachedGifs?: Array<Out_chat_AttachedGif | null> | null;
	text?: string | null;
	actionResponse?: Out_chat_ActionResponse | null;
	cardsV2?: Array<Out_chat_CardWithId | null> | null;
	formattedText?: string | null;
	lastUpdateTime?: string | null;
	deletionMetadata?: Out_chat_DeletionMetadata | null;
	fallbackText?: string | null;
	createTime?: string | null;
	silent?: boolean | null;
	argumentText?: string | null;
	emojiReactionSummaries?: Array<Out_chat_EmojiReactionSummary | null> | null;
	name?: string | null;
	privateMessageViewer?: Out_chat_User | null;
	threadReply?: boolean | null;
	[key: string]: unknown;
};
export type Out_chat_MessageBatchCreatedEventData = {
	messages?: Array<Out_chat_MessageCreatedEventData | null> | null;
	[key: string]: unknown;
};
export type Out_chat_MessageBatchDeletedEventData = {
	messages?: Array<Out_chat_MessageDeletedEventData | null> | null;
	[key: string]: unknown;
};
export type Out_chat_MessageBatchUpdatedEventData = {
	messages?: Array<Out_chat_MessageUpdatedEventData | null> | null;
	[key: string]: unknown;
};
export type Out_chat_MessageCreatedEventData = {
	message?: Out_chat_Message | null;
	[key: string]: unknown;
};
export type Out_chat_MessageDeletedEventData = {
	message?: Out_chat_Message | null;
	[key: string]: unknown;
};
export type Out_chat_MessagePin = {
	message?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_chat_MessageUpdatedEventData = {
	message?: Out_chat_Message | null;
	[key: string]: unknown;
};
export type Out_chat_MoveSectionItemResponse = {
	sectionItem?: Out_chat_SectionItem | null;
	[key: string]: unknown;
};
export type Out_chat_PermissionSetting = {
	assistantManagersAllowed?: boolean | null;
	managersAllowed?: boolean | null;
	membersAllowed?: boolean | null;
	[key: string]: unknown;
};
export type Out_chat_PermissionSettings = {
	modifySpaceDetails?: Out_chat_PermissionSetting | null;
	manageMembersAndGroups?: Out_chat_PermissionSetting | null;
	useAtMentionAll?: Out_chat_PermissionSetting | null;
	manageWebhooks?: Out_chat_PermissionSetting | null;
	replyMessages?: Out_chat_PermissionSetting | null;
	manageApps?: Out_chat_PermissionSetting | null;
	viewSpaceMembership?: Out_chat_PermissionSetting | null;
	toggleHistory?: Out_chat_PermissionSetting | null;
	postMessages?: Out_chat_PermissionSetting | null;
	[key: string]: unknown;
};
export type Out_chat_PositionSectionResponse = {
	section?: Out_chat_GoogleChatV1Section | null;
	[key: string]: unknown;
};
export type Out_chat_Principal = {
	audience?: Out_chat_Audience | null;
	[key: string]: unknown;
};
export type Out_chat_QuotedMessageMetadata = {
	lastUpdateTime?: string | null;
	name?: string | null;
	forwardedMetadata?: Out_chat_ForwardedMetadata | null;
	quotedMessageSnapshot?: Out_chat_QuotedMessageSnapshot | null;
	quoteType?: string | null;
	[key: string]: unknown;
};
export type Out_chat_QuotedMessageSnapshot = {
	text?: string | null;
	annotations?: Array<Out_chat_Annotation | null> | null;
	formattedText?: string | null;
	sender?: string | null;
	attachments?: Array<Out_chat_Attachment | null> | null;
	[key: string]: unknown;
};
export type Out_chat_Reaction = {
	name?: string | null;
	emoji?: Out_chat_Emoji | null;
	user?: Out_chat_User | null;
	[key: string]: unknown;
};
export type Out_chat_ReactionBatchCreatedEventData = {
	reactions?: Array<Out_chat_ReactionCreatedEventData | null> | null;
	[key: string]: unknown;
};
export type Out_chat_ReactionBatchDeletedEventData = {
	reactions?: Array<Out_chat_ReactionDeletedEventData | null> | null;
	[key: string]: unknown;
};
export type Out_chat_ReactionCreatedEventData = {
	reaction?: Out_chat_Reaction | null;
	[key: string]: unknown;
};
export type Out_chat_ReactionDeletedEventData = {
	reaction?: Out_chat_Reaction | null;
	[key: string]: unknown;
};
export type Out_chat_RichLinkMetadata = {
	chatSpaceLinkData?: Out_chat_ChatSpaceLinkData | null;
	richLinkType?: string | null;
	uri?: string | null;
	driveLinkData?: Out_chat_DriveLinkData | null;
	meetSpaceLinkData?: Out_chat_MeetSpaceLinkData | null;
	calendarEventLinkData?: Out_chat_CalendarEventLinkData | null;
	[key: string]: unknown;
};
export type Out_chat_SearchMessageResult = {
	spaceMuteSetting?: string | null;
	message?: Out_chat_Message | null;
	read?: boolean | null;
	[key: string]: unknown;
};
export type Out_chat_SearchMessagesResponse = {
	nextPageToken?: string | null;
	results?: Array<Out_chat_SearchMessageResult | null> | null;
	[key: string]: unknown;
};
export type Out_chat_SearchSpaceResult = {
	space?: Out_chat_Space | null;
	[key: string]: unknown;
};
export type Out_chat_SearchSpacesResponse = {
	totalSize?: number | null;
	nextPageToken?: string | null;
	spaces?: Array<Out_chat_Space | null> | null;
	results?: Array<Out_chat_SearchSpaceResult | null> | null;
	[key: string]: unknown;
};
export type Out_chat_SectionItem = {
	space?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_chat_SelectionItems = {
	items?: Array<Out_chat_GoogleAppsCardV1SelectionItem | null> | null;
	[key: string]: unknown;
};
export type Out_chat_SlashCommand = {
	commandId?: string | null;
	[key: string]: unknown;
};
export type Out_chat_SlashCommandMetadata = {
	commandId?: string | null;
	bot?: Out_chat_User | null;
	triggersDialog?: boolean | null;
	type?: string | null;
	commandName?: string | null;
	[key: string]: unknown;
};
export type Out_chat_Snippet = {
	imagePreview?: Out_chat_ElementsImage | null;
	text?: string | null;
	[key: string]: unknown;
};
export type Out_chat_Space = {
	spaceHistoryState?: string | null;
	lastActiveTime?: string | null;
	displayName?: string | null;
	customer?: string | null;
	singleUserBotDm?: boolean | null;
	permissionSettings?: Out_chat_PermissionSettings | null;
	importMode?: boolean | null;
	membershipCount?: Out_chat_MembershipCount | null;
	spaceUri?: string | null;
	predefinedPermissionSettings?: string | null;
	spaceType?: string | null;
	importModeExpireTime?: string | null;
	sessionEnableTime?: string | null;
	adminInstalled?: boolean | null;
	spaceThreadingState?: string | null;
	createTime?: string | null;
	accessSettings?: Out_chat_AccessSettings | null;
	type?: string | null;
	sessionState?: string | null;
	threaded?: boolean | null;
	externalUserAllowed?: boolean | null;
	spaceDetails?: Out_chat_SpaceDetails | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_chat_SpaceBatchUpdatedEventData = {
	spaces?: Array<Out_chat_SpaceUpdatedEventData | null> | null;
	[key: string]: unknown;
};
export type Out_chat_SpaceDetails = {
	description?: string | null;
	guidelines?: string | null;
	[key: string]: unknown;
};
export type Out_chat_SpaceEvent = {
	name?: string | null;
	reactionBatchCreatedEventData?: Out_chat_ReactionBatchCreatedEventData | null;
	membershipDeletedEventData?: Out_chat_MembershipDeletedEventData | null;
	messageBatchDeletedEventData?: Out_chat_MessageBatchDeletedEventData | null;
	membershipCreatedEventData?: Out_chat_MembershipCreatedEventData | null;
	reactionCreatedEventData?: Out_chat_ReactionCreatedEventData | null;
	membershipBatchCreatedEventData?: Out_chat_MembershipBatchCreatedEventData | null;
	messageBatchUpdatedEventData?: Out_chat_MessageBatchUpdatedEventData | null;
	membershipBatchDeletedEventData?: Out_chat_MembershipBatchDeletedEventData | null;
	messageCreatedEventData?: Out_chat_MessageCreatedEventData | null;
	eventType?: string | null;
	eventTime?: string | null;
	reactionBatchDeletedEventData?: Out_chat_ReactionBatchDeletedEventData | null;
	spaceUpdatedEventData?: Out_chat_SpaceUpdatedEventData | null;
	membershipUpdatedEventData?: Out_chat_MembershipUpdatedEventData | null;
	messageBatchCreatedEventData?: Out_chat_MessageBatchCreatedEventData | null;
	reactionDeletedEventData?: Out_chat_ReactionDeletedEventData | null;
	messageUpdatedEventData?: Out_chat_MessageUpdatedEventData | null;
	messageDeletedEventData?: Out_chat_MessageDeletedEventData | null;
	spaceBatchUpdatedEventData?: Out_chat_SpaceBatchUpdatedEventData | null;
	membershipBatchUpdatedEventData?: Out_chat_MembershipBatchUpdatedEventData | null;
	[key: string]: unknown;
};
export type Out_chat_SpaceNotificationSetting = {
	notificationSetting?: string | null;
	muteSetting?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_chat_SpaceReadState = {
	lastReadTime?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_chat_SpaceUpdatedEventData = {
	space?: Out_chat_Space | null;
	[key: string]: unknown;
};
export type Out_chat_Thread = {
	threadKey?: string | null;
	threadMetadata?: Out_chat_ThreadMetadata | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_chat_ThreadMetadata = {
	title?: string | null;
	icon?: Out_chat_GoogleChatV1Icon | null;
	[key: string]: unknown;
};
export type Out_chat_ThreadReadState = {
	lastReadTime?: string | null;
	name?: string | null;
	[key: string]: unknown;
};
export type Out_chat_UpdatedWidget = {
	widget?: string | null;
	suggestions?: Out_chat_SelectionItems | null;
	[key: string]: unknown;
};
export type Out_chat_UploadAttachmentResponse = {
	attachmentDataRef?: Out_chat_AttachmentDataRef | null;
	[key: string]: unknown;
};
export type Out_chat_User = {
	avatarUrl?: string | null;
	domainId?: string | null;
	email?: string | null;
	displayName?: string | null;
	isAnonymous?: boolean | null;
	name?: string | null;
	type?: string | null;
	[key: string]: unknown;
};
export type Out_chat_UserMentionMetadata = {
	type?: string | null;
	user?: Out_chat_User | null;
	[key: string]: unknown;
};
export type Out_workspaceevents_DriveOptions = {
	includeDescendants?: boolean | null;
	[key: string]: unknown;
};
export type Out_workspaceevents_ListSubscriptionsResponse = {
	nextPageToken?: string | null;
	subscriptions?: Array<Out_workspaceevents_Subscription | null> | null;
	[key: string]: unknown;
};
export type Out_workspaceevents_NotificationEndpoint = {
	pubsubTopic?: string | null;
	[key: string]: unknown;
};
export type Out_workspaceevents_Operation = {
	name?: string | null;
	metadata?: { [key: string]: unknown | null } | null;
	error?: Out_workspaceevents_Status | null;
	response?: { [key: string]: unknown | null } | null;
	done?: boolean | null;
	[key: string]: unknown;
};
export type Out_workspaceevents_PayloadOptions = {
	includeResource?: boolean | null;
	fieldMask?: string | null;
	[key: string]: unknown;
};
export type Out_workspaceevents_Status = {
	details?: Array<{ [key: string]: unknown | null } | null> | null;
	code?: number | null;
	message?: string | null;
	[key: string]: unknown;
};
export type Out_workspaceevents_Subscription = {
	authority?: string | null;
	uid?: string | null;
	updateTime?: string | null;
	driveOptions?: Out_workspaceevents_DriveOptions | null;
	eventTypes?: Array<string | null> | null;
	state?: string | null;
	targetResource?: string | null;
	etag?: string | null;
	payloadOptions?: Out_workspaceevents_PayloadOptions | null;
	createTime?: string | null;
	expireTime?: string | null;
	serviceAccountAuthority?: string | null;
	notificationEndpoint?: Out_workspaceevents_NotificationEndpoint | null;
	name?: string | null;
	suspensionReason?: string | null;
	reconciling?: boolean | null;
	ttl?: string | null;
	userAuthority?: string | null;
	[key: string]: unknown;
};

export type GoogleChatEndpointOutputs = {
	'availability.get': Out_chat_Availability | null;
	'availability.markAsActive': Out_chat_Availability | null;
	'availability.markAsAway': Out_chat_Availability | null;
	'availability.markAsDoNotDisturb': Out_chat_Availability | null;
	'availability.update': Out_chat_Availability | null;
	'customEmojis.create': Out_chat_CustomEmoji | null;
	'customEmojis.delete': Out_chat_Empty;
	'customEmojis.get': Out_chat_CustomEmoji | null;
	'customEmojis.list': Out_chat_ListCustomEmojisResponse | null;
	'media.download': { base64: string; contentType: string | null };
	'media.upload': Out_chat_UploadAttachmentResponse | null;
	'members.create': Out_chat_Membership | null;
	'members.delete': Out_chat_Membership | null;
	'members.get': Out_chat_Membership | null;
	'members.list': Out_chat_ListMembershipsResponse | null;
	'members.update': Out_chat_Membership | null;
	'messagePins.create': Out_chat_MessagePin | null;
	'messagePins.delete': Out_chat_Empty;
	'messagePins.list': Out_chat_ListMessagePinsResponse | null;
	'messages.create': Out_chat_Message | null;
	'messages.delete': Out_chat_Empty;
	'messages.get': Out_chat_Message | null;
	'messages.list': Out_chat_ListMessagesResponse | null;
	'messages.replace': Out_chat_Message | null;
	'messages.search': Out_chat_SearchMessagesResponse | null;
	'messages.update': Out_chat_Message | null;
	'notificationSettings.get': Out_chat_SpaceNotificationSetting | null;
	'notificationSettings.update': Out_chat_SpaceNotificationSetting | null;
	'operations.get': Out_workspaceevents_Operation | null;
	'reactions.create': Out_chat_Reaction | null;
	'reactions.delete': Out_chat_Empty;
	'reactions.list': Out_chat_ListReactionsResponse | null;
	'readState.getSpace': Out_chat_SpaceReadState | null;
	'readState.getThread': Out_chat_ThreadReadState | null;
	'readState.updateSpace': Out_chat_SpaceReadState | null;
	'readState.updateThread': Out_chat_ThreadReadState | null;
	'sections.create': Out_chat_GoogleChatV1Section | null;
	'sections.delete': Out_chat_Empty;
	'sections.list': Out_chat_ListSectionsResponse | null;
	'sections.listItems': Out_chat_ListSectionItemsResponse | null;
	'sections.moveItem': Out_chat_MoveSectionItemResponse | null;
	'sections.position': Out_chat_PositionSectionResponse | null;
	'sections.update': Out_chat_GoogleChatV1Section | null;
	'spaceEvents.get': Out_chat_SpaceEvent | null;
	'spaceEvents.list': Out_chat_ListSpaceEventsResponse | null;
	'spaces.create': Out_chat_Space | null;
	'spaces.delete': Out_chat_Empty;
	'spaces.findDirectMessage': Out_chat_Space | null;
	'spaces.findGroupChats': Out_chat_FindGroupChatsResponse | null;
	'spaces.get': Out_chat_Space | null;
	'spaces.list': Out_chat_ListSpacesResponse | null;
	'spaces.search': Out_chat_SearchSpacesResponse | null;
	'spaces.setup': Out_chat_Space | null;
	'spaces.update': Out_chat_Space | null;
	'subscriptions.create': Out_workspaceevents_Operation | null;
	'subscriptions.delete': Out_workspaceevents_Operation | null;
	'subscriptions.get': Out_workspaceevents_Subscription | null;
	'subscriptions.list': Out_workspaceevents_ListSubscriptionsResponse | null;
	'subscriptions.reactivate': Out_workspaceevents_Operation | null;
	'subscriptions.update': Out_workspaceevents_Operation | null;
};

export type OperationId = keyof GoogleChatEndpointInputs;
export {
	inputSchemas as GoogleChatEndpointInputSchemas,
	outputSchemas as GoogleChatEndpointOutputSchemas,
} from './schemas';
