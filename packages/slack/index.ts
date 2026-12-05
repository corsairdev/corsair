import type {
	BindEndpoints,
	BindWebhooks,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	CorsairWebhook,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { attachManagedRefreshAuth, getManagedAccessToken } from 'corsair/hub';
import type { SlackEndpointInputs, SlackEndpointOutputs } from './endpoints';
import {
	Channels,
	Files,
	Messages,
	Reactions,
	Stars,
	UserGroups,
	Users,
} from './endpoints';
import {
	conversationsGetTeams,
	conversationsSearch,
	conversationsSetTeams,
	listTeams,
} from './endpoints/admin';
import {
	slackGeneratedEndpointMeta,
	slackGeneratedEndpointSchemas,
	slackGeneratedEndpointsNested,
} from './endpoints/generated/catalog';
import {
	SlackEndpointInputSchemas,
	SlackEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SlackSchema } from './schema';
import {
	ChallengeWebhooks,
	ChannelWebhooks,
	FileWebhooks,
	MessageWebhooks,
	ReactionWebhooks,
	UserWebhooks,
} from './webhooks';
import { resolveSlackOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';
import { matchSlackTenantWebhook } from './webhooks/tenant-matcher';
import type {
	ChallengeEvent,
	ChannelCreatedEvent,
	FileCreatedEvent,
	FilePublicEvent,
	FileSharedEvent,
	MessageEvent,
	ReactionAddedEvent,
	SlackWebhookOutputs,
	SlackWebhookPayload,
	TeamJoinEvent,
	UserChangeEvent,
} from './webhooks/types';
import {
	ChannelCreatedEventSchema,
	FileCreatedEventSchema,
	FilePublicEventSchema,
	FileSharedEventSchema,
	MessageEventSchema,
	ReactionAddedEventSchema,
	SlackChallengePayloadSchema,
	SlackChannelCreatedPayloadSchema,
	SlackFileCreatedPayloadSchema,
	SlackFilePublicPayloadSchema,
	SlackFileSharedPayloadSchema,
	SlackMessagePayloadSchema,
	SlackReactionAddedPayloadSchema,
	SlackTeamJoinPayloadSchema,
	SlackUrlVerificationPayloadSchema,
	SlackUserChangePayloadSchema,
	TeamJoinEventSchema,
	UserChangeEventSchema,
} from './webhooks/types';

export const Admin = {
	listTeams,
	conversationsSearch,
	conversationsGetTeams,
	conversationsSetTeams,
};

export type { SlackReactionName } from './endpoints';

export type SlackEndpoints = {
	channelsArchive: SlackEndpoint<'channelsArchive'>;
	channelsClose: SlackEndpoint<'channelsClose'>;
	channelsCreate: SlackEndpoint<'channelsCreate'>;
	channelsGet: SlackEndpoint<'channelsGet'>;
	channelsList: SlackEndpoint<'channelsList'>;
	channelsListMine: SlackEndpoint<'channelsListMine'>;
	channelsGetHistory: SlackEndpoint<'channelsGetHistory'>;
	channelsInvite: SlackEndpoint<'channelsInvite'>;
	channelsJoin: SlackEndpoint<'channelsJoin'>;
	channelsKick: SlackEndpoint<'channelsKick'>;
	channelsLeave: SlackEndpoint<'channelsLeave'>;
	channelsGetMembers: SlackEndpoint<'channelsGetMembers'>;
	channelsOpen: SlackEndpoint<'channelsOpen'>;
	channelsRename: SlackEndpoint<'channelsRename'>;
	channelsGetReplies: SlackEndpoint<'channelsGetReplies'>;
	channelsSetPurpose: SlackEndpoint<'channelsSetPurpose'>;
	channelsSetTopic: SlackEndpoint<'channelsSetTopic'>;
	channelsUnarchive: SlackEndpoint<'channelsUnarchive'>;
	usersGet: SlackEndpoint<'usersGet'>;
	usersList: SlackEndpoint<'usersList'>;
	usersGetProfile: SlackEndpoint<'usersGetProfile'>;
	usersGetPresence: SlackEndpoint<'usersGetPresence'>;
	usersUpdateProfile: SlackEndpoint<'usersUpdateProfile'>;
	userGroupsCreate: SlackEndpoint<'userGroupsCreate'>;
	userGroupsDisable: SlackEndpoint<'userGroupsDisable'>;
	userGroupsEnable: SlackEndpoint<'userGroupsEnable'>;
	userGroupsList: SlackEndpoint<'userGroupsList'>;
	userGroupsUpdate: SlackEndpoint<'userGroupsUpdate'>;
	filesDownload: SlackEndpoint<'filesDownload'>;
	filesGet: SlackEndpoint<'filesGet'>;
	filesList: SlackEndpoint<'filesList'>;
	filesUpload: SlackEndpoint<'filesUpload'>;
	messagesDelete: SlackEndpoint<'messagesDelete'>;
	messagesGetPermalink: SlackEndpoint<'messagesGetPermalink'>;
	messagesSearch: SlackEndpoint<'messagesSearch'>;
	postMessage: SlackEndpoint<'postMessage'>;
	messagesUpdate: SlackEndpoint<'messagesUpdate'>;
	reactionsAdd: SlackEndpoint<'reactionsAdd'>;
	reactionsGet: SlackEndpoint<'reactionsGet'>;
	reactionsRemove: SlackEndpoint<'reactionsRemove'>;
	starsAdd: SlackEndpoint<'starsAdd'>;
	starsRemove: SlackEndpoint<'starsRemove'>;
	starsList: SlackEndpoint<'starsList'>;
	adminTeamsList: SlackEndpoint<'adminTeamsList'>;
	adminConversationsSearch: SlackEndpoint<'adminConversationsSearch'>;
	adminConversationsGetTeams: SlackEndpoint<'adminConversationsGetTeams'>;
	adminConversationsSetTeams: SlackEndpoint<'adminConversationsSetTeams'>;
};

// The plugin's first operations, hand-written.
const legacyEndpointsNested = {
	channels: {
		archive: Channels.archive,
		close: Channels.close,
		create: Channels.create,
		get: Channels.get,
		list: Channels.list,
		listMine: Channels.listMine,
		getHistory: Channels.getHistory,
		invite: Channels.invite,
		join: Channels.join,
		kick: Channels.kick,
		leave: Channels.leave,
		getMembers: Channels.getMembers,
		open: Channels.open,
		rename: Channels.rename,
		getReplies: Channels.getReplies,
		setPurpose: Channels.setPurpose,
		setTopic: Channels.setTopic,
		unarchive: Channels.unarchive,
	},
	users: {
		get: Users.get,
		list: Users.list,
		getProfile: Users.getProfile,
		getPresence: Users.getPresence,
		updateProfile: Users.updateProfile,
	},
	userGroups: {
		create: UserGroups.create,
		disable: UserGroups.disable,
		enable: UserGroups.enable,
		list: UserGroups.list,
		update: UserGroups.update,
	},
	files: {
		download: Files.download,
		get: Files.get,
		list: Files.list,
		upload: Files.upload,
	},
	messages: {
		delete: Messages.delete,
		getPermalink: Messages.getPermalink,
		search: Messages.search,
		post: Messages.post,
		update: Messages.update,
	},
	reactions: {
		add: Reactions.add,
		get: Reactions.get,
		remove: Reactions.remove,
	},
	stars: {
		add: Stars.add,
		remove: Stars.remove,
		list: Stars.list,
	},
	admin: {
		listTeams: Admin.listTeams,
		conversationsSearch: Admin.conversationsSearch,
		conversationsGetTeams: Admin.conversationsGetTeams,
		conversationsSetTeams: Admin.conversationsSetTeams,
	},
} as const;

// Every other Web API method a workspace token can call, generated from
// docs.slack.dev (endpoints/generated). A method the hand-written operations
// call is not generated again.
const generated = slackGeneratedEndpointsNested;
const legacy = legacyEndpointsNested;

const slackEndpointsNested = {
	...generated,
	...legacy,
	channels: { ...generated.channels, ...legacy.channels },
	files: { ...generated.files, ...legacy.files },
	messages: { ...generated.messages, ...legacy.messages },
	reactions: { ...generated.reactions, ...legacy.reactions },
	userGroups: { ...generated.userGroups, ...legacy.userGroups },
	users: { ...generated.users, ...legacy.users },
} as const;

export const slackEndpointSchemas = {
	...slackGeneratedEndpointSchemas,
	'channels.archive': {
		input: SlackEndpointInputSchemas.channelsArchive,
		output: SlackEndpointOutputSchemas.channelsArchive,
	},
	'channels.close': {
		input: SlackEndpointInputSchemas.channelsClose,
		output: SlackEndpointOutputSchemas.channelsClose,
	},
	'channels.create': {
		input: SlackEndpointInputSchemas.channelsCreate,
		output: SlackEndpointOutputSchemas.channelsCreate,
	},
	'channels.get': {
		input: SlackEndpointInputSchemas.channelsGet,
		output: SlackEndpointOutputSchemas.channelsGet,
	},
	'channels.list': {
		input: SlackEndpointInputSchemas.channelsList,
		output: SlackEndpointOutputSchemas.channelsList,
	},
	'channels.listMine': {
		input: SlackEndpointInputSchemas.channelsListMine,
		output: SlackEndpointOutputSchemas.channelsListMine,
	},
	'channels.getHistory': {
		input: SlackEndpointInputSchemas.channelsGetHistory,
		output: SlackEndpointOutputSchemas.channelsGetHistory,
	},
	'channels.invite': {
		input: SlackEndpointInputSchemas.channelsInvite,
		output: SlackEndpointOutputSchemas.channelsInvite,
	},
	'channels.join': {
		input: SlackEndpointInputSchemas.channelsJoin,
		output: SlackEndpointOutputSchemas.channelsJoin,
	},
	'channels.kick': {
		input: SlackEndpointInputSchemas.channelsKick,
		output: SlackEndpointOutputSchemas.channelsKick,
	},
	'channels.leave': {
		input: SlackEndpointInputSchemas.channelsLeave,
		output: SlackEndpointOutputSchemas.channelsLeave,
	},
	'channels.getMembers': {
		input: SlackEndpointInputSchemas.channelsGetMembers,
		output: SlackEndpointOutputSchemas.channelsGetMembers,
	},
	'channels.open': {
		input: SlackEndpointInputSchemas.channelsOpen,
		output: SlackEndpointOutputSchemas.channelsOpen,
	},
	'channels.rename': {
		input: SlackEndpointInputSchemas.channelsRename,
		output: SlackEndpointOutputSchemas.channelsRename,
	},
	'channels.getReplies': {
		input: SlackEndpointInputSchemas.channelsGetReplies,
		output: SlackEndpointOutputSchemas.channelsGetReplies,
	},
	'channels.setPurpose': {
		input: SlackEndpointInputSchemas.channelsSetPurpose,
		output: SlackEndpointOutputSchemas.channelsSetPurpose,
	},
	'channels.setTopic': {
		input: SlackEndpointInputSchemas.channelsSetTopic,
		output: SlackEndpointOutputSchemas.channelsSetTopic,
	},
	'channels.unarchive': {
		input: SlackEndpointInputSchemas.channelsUnarchive,
		output: SlackEndpointOutputSchemas.channelsUnarchive,
	},
	'users.get': {
		input: SlackEndpointInputSchemas.usersGet,
		output: SlackEndpointOutputSchemas.usersGet,
	},
	'users.list': {
		input: SlackEndpointInputSchemas.usersList,
		output: SlackEndpointOutputSchemas.usersList,
	},
	'users.getProfile': {
		input: SlackEndpointInputSchemas.usersGetProfile,
		output: SlackEndpointOutputSchemas.usersGetProfile,
	},
	'users.getPresence': {
		input: SlackEndpointInputSchemas.usersGetPresence,
		output: SlackEndpointOutputSchemas.usersGetPresence,
	},
	'users.updateProfile': {
		input: SlackEndpointInputSchemas.usersUpdateProfile,
		output: SlackEndpointOutputSchemas.usersUpdateProfile,
	},
	'userGroups.create': {
		input: SlackEndpointInputSchemas.userGroupsCreate,
		output: SlackEndpointOutputSchemas.userGroupsCreate,
	},
	'userGroups.disable': {
		input: SlackEndpointInputSchemas.userGroupsDisable,
		output: SlackEndpointOutputSchemas.userGroupsDisable,
	},
	'userGroups.enable': {
		input: SlackEndpointInputSchemas.userGroupsEnable,
		output: SlackEndpointOutputSchemas.userGroupsEnable,
	},
	'userGroups.list': {
		input: SlackEndpointInputSchemas.userGroupsList,
		output: SlackEndpointOutputSchemas.userGroupsList,
	},
	'userGroups.update': {
		input: SlackEndpointInputSchemas.userGroupsUpdate,
		output: SlackEndpointOutputSchemas.userGroupsUpdate,
	},
	'files.download': {
		input: SlackEndpointInputSchemas.filesDownload,
		output: SlackEndpointOutputSchemas.filesDownload,
	},
	'files.get': {
		input: SlackEndpointInputSchemas.filesGet,
		output: SlackEndpointOutputSchemas.filesGet,
	},
	'files.list': {
		input: SlackEndpointInputSchemas.filesList,
		output: SlackEndpointOutputSchemas.filesList,
	},
	'files.upload': {
		input: SlackEndpointInputSchemas.filesUpload,
		output: SlackEndpointOutputSchemas.filesUpload,
	},
	'messages.delete': {
		input: SlackEndpointInputSchemas.messagesDelete,
		output: SlackEndpointOutputSchemas.messagesDelete,
	},
	'messages.getPermalink': {
		input: SlackEndpointInputSchemas.messagesGetPermalink,
		output: SlackEndpointOutputSchemas.messagesGetPermalink,
	},
	'messages.search': {
		input: SlackEndpointInputSchemas.messagesSearch,
		output: SlackEndpointOutputSchemas.messagesSearch,
	},
	'messages.post': {
		input: SlackEndpointInputSchemas.postMessage,
		output: SlackEndpointOutputSchemas.postMessage,
	},
	'messages.update': {
		input: SlackEndpointInputSchemas.messagesUpdate,
		output: SlackEndpointOutputSchemas.messagesUpdate,
	},
	'reactions.add': {
		input: SlackEndpointInputSchemas.reactionsAdd,
		output: SlackEndpointOutputSchemas.reactionsAdd,
	},
	'reactions.get': {
		input: SlackEndpointInputSchemas.reactionsGet,
		output: SlackEndpointOutputSchemas.reactionsGet,
	},
	'reactions.remove': {
		input: SlackEndpointInputSchemas.reactionsRemove,
		output: SlackEndpointOutputSchemas.reactionsRemove,
	},
	'stars.add': {
		input: SlackEndpointInputSchemas.starsAdd,
		output: SlackEndpointOutputSchemas.starsAdd,
	},
	'stars.remove': {
		input: SlackEndpointInputSchemas.starsRemove,
		output: SlackEndpointOutputSchemas.starsRemove,
	},
	'stars.list': {
		input: SlackEndpointInputSchemas.starsList,
		output: SlackEndpointOutputSchemas.starsList,
	},
	'admin.listTeams': {
		input: SlackEndpointInputSchemas.adminTeamsList,
		output: SlackEndpointOutputSchemas.adminTeamsList,
	},
	'admin.conversationsSearch': {
		input: SlackEndpointInputSchemas.adminConversationsSearch,
		output: SlackEndpointOutputSchemas.adminConversationsSearch,
	},
	'admin.conversationsGetTeams': {
		input: SlackEndpointInputSchemas.adminConversationsGetTeams,
		output: SlackEndpointOutputSchemas.adminConversationsGetTeams,
	},
	'admin.conversationsSetTeams': {
		input: SlackEndpointInputSchemas.adminConversationsSetTeams,
		output: SlackEndpointOutputSchemas.adminConversationsSetTeams,
	},
} as const;

export type SlackWebhooks = {
	challenge: SlackWebhook<'challenge', ChallengeEvent>;
	reactionAdded: SlackWebhook<'reactionAdded', ReactionAddedEvent>;
	message: SlackWebhook<'message', MessageEvent>;
	channelCreated: SlackWebhook<'channelCreated', ChannelCreatedEvent>;
	teamJoin: SlackWebhook<'teamJoin', TeamJoinEvent>;
	userChange: SlackWebhook<'userChange', UserChangeEvent>;
	fileCreated: SlackWebhook<'fileCreated', FileCreatedEvent>;
	filePublic: SlackWebhook<'filePublic', FilePublicEvent>;
	fileShared: SlackWebhook<'fileShared', FileSharedEvent>;
};

const slackWebhooksNested = {
	challenge: {
		challenge: ChallengeWebhooks.challenge,
	},
	messages: {
		message: MessageWebhooks.message,
	},
	channels: {
		created: ChannelWebhooks.created,
	},
	reactions: {
		added: ReactionWebhooks.added,
	},
	users: {
		teamJoin: UserWebhooks.teamJoin,
		userChange: UserWebhooks.userChange,
	},
	files: {
		created: FileWebhooks.created,
		public: FileWebhooks.public,
		shared: FileWebhooks.shared,
	},
} as const;

const defaultAuthType = 'api_key' as const;

/**
 * Risk-level metadata for each Slack endpoint.
 * Used by the MCP server permission system to decide allow / deny / require_approval.
 */
const slackEndpointMeta = {
	...slackGeneratedEndpointMeta,
	'channels.archive': {
		riskLevel: 'destructive',
		description: 'Archive a Slack channel',
	},
	'channels.close': {
		riskLevel: 'write',
		description: 'Close a direct message or multi-party DM',
	},
	'channels.create': {
		riskLevel: 'write',
		description: 'Create a new Slack channel',
	},
	'channels.get': {
		riskLevel: 'read',
		description: 'Get info about a channel',
	},
	'channels.list': {
		riskLevel: 'read',
		description:
			"List channels the app can see. Public only unless types includes private_channel, which adds private ones the app was added to. channels.listMine lists a user's own conversations",
	},
	'channels.getHistory': {
		riskLevel: 'read',
		description:
			'Top-level messages of one conversation. Thread replies are not included; use channels.getReplies.',
	},
	'channels.invite': {
		riskLevel: 'write',
		description: 'Invite users to a channel',
	},
	'channels.join': { riskLevel: 'write', description: 'Join a channel' },
	'channels.kick': {
		riskLevel: 'write',
		description: 'Remove a user from a channel',
	},
	'channels.leave': { riskLevel: 'write', description: 'Leave a channel' },
	'channels.listMine': {
		riskLevel: 'read',
		description:
			"List the conversations the connected user is in. Public only unless types includes private_channel, mpim or im. Needs a user token; with only a bot token it lists the bot's conversations",
	},
	'channels.getMembers': {
		riskLevel: 'read',
		description: 'List members of a channel',
	},
	'channels.open': {
		riskLevel: 'write',
		description: 'Open a direct message or multi-party DM',
	},
	'channels.rename': { riskLevel: 'write', description: 'Rename a channel' },
	'channels.getReplies': {
		riskLevel: 'read',
		description:
			"Messages of one thread. ts is the parent message's ts, from channels.getHistory or messages.search.",
	},
	'channels.setPurpose': {
		riskLevel: 'write',
		description: 'Set the purpose of a channel',
	},
	'channels.setTopic': {
		riskLevel: 'write',
		description: 'Set the topic of a channel',
	},
	'channels.unarchive': {
		riskLevel: 'write',
		description: 'Unarchive a channel',
	},
	'users.get': { riskLevel: 'read', description: 'Get info about a user' },
	'users.list': {
		riskLevel: 'read',
		description:
			'List workspace members, including invited, deactivated and deleted users. profile.email needs the users:read.email scope. Use users.get for a known id.',
	},
	'users.getProfile': { riskLevel: 'read', description: 'Get a user profile' },
	'users.getPresence': {
		riskLevel: 'read',
		description: 'Get the presence status of a user',
	},
	'users.updateProfile': {
		riskLevel: 'write',
		description: "Update the authenticated user's profile",
	},
	'userGroups.create': {
		riskLevel: 'write',
		description: 'Create a user group',
	},
	'userGroups.disable': {
		riskLevel: 'write',
		description: 'Disable a user group',
	},
	'userGroups.enable': {
		riskLevel: 'write',
		description: 'Enable a user group',
	},
	'userGroups.list': {
		riskLevel: 'read',
		description: 'List user groups in the workspace',
	},
	'userGroups.update': {
		riskLevel: 'write',
		description: 'Update a user group',
	},
	'files.download': {
		riskLevel: 'read',
		description:
			"Download one file's content by id (an image, PDF or any upload). Needs a token that can see the file; private channels and DMs need the user token.",
	},
	'files.get': {
		riskLevel: 'read',
		description: 'Get metadata of one file by id, not its content.',
	},
	'files.list': {
		riskLevel: 'read',
		description:
			'List file metadata, not file content. Filter by channel, user, types or ts_from/ts_to.',
	},
	'files.upload': { riskLevel: 'write', description: 'Upload a file to Slack' },
	'messages.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a message. The bot can delete only its own messages; pass as_user: true to delete one the person sent.',
	},
	'messages.getPermalink': {
		riskLevel: 'read',
		description: 'Get a permalink for a message',
	},
	'messages.search': {
		riskLevel: 'read',
		description:
			'Search messages with structured fields (keywords, in, from, with, after, before, on, during, hasPin, hasReaction, isThread, ...) or a raw query in Slack search syntax; no modifier syntax needed. Needs a user token.',
	},
	'messages.post': {
		riskLevel: 'write',
		description:
			'Post a message to a channel or DM. Sends as the Corsair bot; with as_user: true it sends as the person, under their name, with their own Slack sign-in.',
	},
	'messages.update': {
		riskLevel: 'write',
		description:
			'Edit a message. The bot can edit only its own messages; pass as_user: true to edit one the person sent.',
	},
	'reactions.add': {
		riskLevel: 'write',
		description: 'Add a reaction emoji to a message',
	},
	'reactions.get': {
		riskLevel: 'read',
		description: 'Get reactions for a message',
	},
	'reactions.remove': {
		riskLevel: 'write',
		description: 'Remove a reaction emoji from a message',
	},
	'stars.add': {
		riskLevel: 'write',
		description:
			'Star an item. Slack replaced stars with Later in 2023: this has no effect the person can see, and Slack will retire it.',
	},
	'stars.remove': {
		riskLevel: 'write',
		description:
			'Unstar an item. Slack replaced stars with Later in 2023: this has no effect the person can see, and Slack will retire it.',
	},
	'stars.list': {
		riskLevel: 'read',
		description:
			"Starred items from before Slack's Later tab (2023). It doesn't show what the person saved for later, and Slack will retire it.",
	},
	'admin.listTeams': {
		riskLevel: 'read',
		description: 'List all teams on an Enterprise organization',
	},
	'admin.conversationsSearch': {
		riskLevel: 'read',
		description: 'Search for channels on an Enterprise organization',
	},
	'admin.conversationsGetTeams': {
		riskLevel: 'read',
		description: 'Get all the workspaces a given channel is connected to',
	},
	'admin.conversationsSetTeams': {
		riskLevel: 'write',
		description:
			'Set the workspaces in an Enterprise grid org that connect to a channel',
	},
} satisfies RequiredPluginEndpointMeta<typeof slackEndpointsNested>;

const slackWebhookSchemas = {
	'challenge.challenge': {
		description:
			'Slack URL verification challenge — respond to confirm the webhook endpoint',
		payload: SlackChallengePayloadSchema,
		response: SlackUrlVerificationPayloadSchema,
	},
	'messages.message': {
		description: 'A message was posted or updated in a channel',
		payload: SlackMessagePayloadSchema,
		response: MessageEventSchema,
	},
	'channels.created': {
		description: 'A new channel was created in the workspace',
		payload: SlackChannelCreatedPayloadSchema,
		response: ChannelCreatedEventSchema,
	},
	'reactions.added': {
		description: 'A reaction emoji was added to a message',
		payload: SlackReactionAddedPayloadSchema,
		response: ReactionAddedEventSchema,
	},
	'users.teamJoin': {
		description: 'A new user joined the workspace',
		payload: SlackTeamJoinPayloadSchema,
		response: TeamJoinEventSchema,
	},
	'users.userChange': {
		description: "A user's profile or account settings were updated",
		payload: SlackUserChangePayloadSchema,
		response: UserChangeEventSchema,
	},
	'files.created': {
		description: 'A file was uploaded or created',
		payload: SlackFileCreatedPayloadSchema,
		response: FileCreatedEventSchema,
	},
	'files.public': {
		description: 'A file was made publicly accessible',
		payload: SlackFilePublicPayloadSchema,
		response: FilePublicEventSchema,
	},
	'files.shared': {
		description: 'A file was shared into a channel',
		payload: SlackFileSharedPayloadSchema,
		response: FileSharedEventSchema,
	},
} as const;

type SlackEndpoint<K extends keyof SlackEndpointOutputs> = CorsairEndpoint<
	SlackContext,
	SlackEndpointInputs[K],
	SlackEndpointOutputs[K]
>;
export const slackAuthConfig = {
	api_key: {
		account: ['team_id'] as const,
	},
	// user_token: the connecting user's xoxp token (search, DMs, private channels).
	oauth_2: {
		account: ['team_id', 'user_token'] as const,
	},
	managed: {
		account: ['team_id', 'user_token'] as const,
	},
} as const satisfies PluginAuthConfig;

/**
 * const endpoints = ctx.endpoints as SlackBoundEndpoints
 */
export type SlackBoundEndpoints = BindEndpoints<typeof slackEndpointsNested>;

type SlackWebhook<K extends keyof SlackWebhookOutputs, TEvent> = CorsairWebhook<
	SlackContext,
	SlackWebhookPayload<TEvent>,
	SlackWebhookOutputs[K]
>;

export type SlackBoundWebhooks = BindWebhooks<SlackWebhooks>;

export type SlackPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	signingSecret?: string;
	hooks?: InternalSlackPlugin['hooks'];
	webhookHooks?: InternalSlackPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	/**
	 * Permission configuration for the Slack plugin.
	 * Controls what the AI agent is allowed to do.
	 * Overrides use dot-notation paths from the Slack endpoint tree — invalid paths are type errors.
	 */
	permissions?: PluginPermissionsConfig<typeof slackEndpointsNested>;
};

export type SlackContext = CorsairPluginContext<
	typeof SlackSchema,
	SlackPluginOptions
>;

export type SlackKeyBuilderContext = KeyBuilderContext<SlackPluginOptions>;

export type BaseSlackPlugin<PluginOptions extends SlackPluginOptions> =
	CorsairPlugin<
		'slack',
		typeof SlackSchema,
		typeof slackEndpointsNested,
		typeof slackWebhooksNested,
		PluginOptions,
		typeof defaultAuthType
	>;

/**
 * We have to type the internal plugin separately from the external plugin
 * Because the internal plugin has to provide options for all possible auth methods
 * The external plugin has to provide options for the auth method the user has selected
 */
export type InternalSlackPlugin = BaseSlackPlugin<SlackPluginOptions>;

export type ExternalSlackPlugin<PluginOptions extends SlackPluginOptions> =
	BaseSlackPlugin<PluginOptions>;

export function slack<const PluginOptions extends SlackPluginOptions>(
	incomingOptions: SlackPluginOptions &
		PluginOptions = {} as SlackPluginOptions & PluginOptions,
): ExternalSlackPlugin<PluginOptions> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'slack',
		authConfig: slackAuthConfig,
		oauthConfig: {
			providerName: 'Slack',
			authUrl: 'https://slack.com/oauth/v2/authorize',
			tokenUrl: 'https://slack.com/api/oauth.v2.access',
			scopes: [
				'channels:read',
				'channels:history',
				'channels:join',
				'channels:manage',
				'groups:read',
				'groups:history',
				'groups:write',
				'im:read',
				'im:history',
				'im:write',
				'mpim:read',
				'mpim:history',
				'mpim:write',
				'chat:write',
				'chat:write.public',
				'reactions:read',
				'reactions:write',
				'files:read',
				'files:write',
				'users:read',
				'users:read.email',
				// The generated operations' bot scopes (pins, bookmarks, canvases...).
				'bookmarks:read',
				'bookmarks:write',
				'calls:read',
				'calls:write',
				'canvases:read',
				'canvases:write',
				'dnd:read',
				'emoji:read',
				'lists:read',
				'lists:write',
				'pins:read',
				'pins:write',
				'remote_files:read',
				'remote_files:share',
				'remote_files:write',
				'team.billing:read',
				'team.preferences:read',
				'team:read',
				'usergroups:read',
				'usergroups:write',
				'users.profile:read',
				'users:write',
			],
		},
		schema: SlackSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: slackEndpointsNested,
		webhooks: slackWebhooksNested,
		endpointMeta: slackEndpointMeta,
		endpointSchemas: slackEndpointSchemas,
		webhookSchemas: slackWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			const hasSlackSignature = 'x-slack-signature' in headers;
			const hasSlackTimestamp = 'x-slack-request-timestamp' in headers;

			return hasSlackSignature && hasSlackTimestamp;
		},
		pluginTenantWebhookMatcher: matchSlackTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveSlackOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: SlackKeyBuilderContext, source) => {
			const authType = ctx.authType;

			if (source === 'webhook' && options.signingSecret) {
				return options.signingSecret;
			}

			if (source === 'webhook') {
				const res = await ctx.keys.get_webhook_signature();

				if (!res) {
					throw new Error(
						'[auth-missing:slack:webhook_signature]: Slack webhook signature is missing',
					);
				}

				return res;
			}

			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			// Check ctx.authType to narrow ctx.keys to the correct key manager type
			if (ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();

				if (!res) {
					throw new AuthMissingError('slack', 'api_key');
				}

				return res;
			} else if (ctx.authType === 'oauth_2') {
				const res = await ctx.keys.get_access_token();

				if (!res) {
					throw new AuthMissingError('slack', 'oauth_2');
				}

				return res;
			}

			if (ctx.authType === 'managed') {
				if (!ctx.hub) {
					throw new Error(
						'[auth-missing:slack:managed]: Hub config is required for managed auth. Pass hub: { ... } to createCorsair().',
					);
				}

				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'slack',
					tenantId: ctx.tenantId,
				};

				const result = await getManagedAccessToken(managedContext);
				await attachManagedRefreshAuth(ctx, managedContext);
				return result.accessToken;
			}

			throw new AuthMissingError('slack', 'oauth_2');
		},
	} satisfies InternalSlackPlugin;
}

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	AllMessageEvents,
	AppMentionEvent,
	BotMessageEvent,
	BotProfile,
	ChannelArchiveMessageEvent,
	ChannelCreatedEvent,
	ChannelJoinMessageEvent,
	ChannelLeaveMessageEvent,
	ChannelNameMessageEvent,
	ChannelPostingPermissionsMessageEvent,
	ChannelPurposeMessageEvent,
	ChannelTopicMessageEvent,
	ChannelUnarchiveMessageEvent,
	EKMAccessDeniedMessageEvent,
	FileCreatedEvent,
	FilePublicEvent,
	FileSharedEvent,
	FileShareMessageEvent,
	GenericMessageEvent,
	MeMessageEvent,
	MessageChangedEvent,
	MessageDeletedEvent,
	MessageEvent,
	MessageRepliedEvent,
	ReactionAddedEvent,
	ReactionItem,
	ReactionRemovedEvent,
	SlackEventMap,
	SlackEventName,
	SlackEventPayload,
	SlackMessageObject,
	SlackUrlVerificationPayload,
	SlackWebhookOutputs,
	SlackWebhookPayload,
	StatusEmojiDisplayInfo,
	TeamJoinEvent,
	ThreadBroadcastMessageEvent,
	UserChangeEvent,
} from './webhooks/types';

export { createSlackEventMatch } from './webhooks/types';

// ─────────────────────────────────────────────────────────────────────────────
// Endpoint Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	AdminConversationsGetTeamsResponse,
	AdminConversationsSearchResponse,
	AdminConversationsSetTeamsResponse,
	AdminTeamsListResponse,
	ChatDeleteResponse,
	ChatGetPermalinkResponse,
	ChatPostMessageResponse,
	ChatUpdateResponse,
	ConversationsArchiveResponse,
	ConversationsCloseResponse,
	ConversationsCreateResponse,
	ConversationsHistoryResponse,
	ConversationsInfoResponse,
	ConversationsInviteResponse,
	ConversationsJoinResponse,
	ConversationsKickResponse,
	ConversationsLeaveResponse,
	ConversationsListResponse,
	ConversationsMembersResponse,
	ConversationsOpenResponse,
	ConversationsRenameResponse,
	ConversationsRepliesResponse,
	ConversationsSetPurposeResponse,
	ConversationsSetTopicResponse,
	ConversationsUnarchiveResponse,
	FilesInfoResponse,
	FilesListResponse,
	FilesUploadResponse,
	ReactionsAddResponse,
	ReactionsGetResponse,
	ReactionsRemoveResponse,
	SearchMessagesResponse,
	SlackEndpointOutputs,
	StarsAddResponse,
	StarsListResponse,
	StarsRemoveResponse,
	UsergroupsCreateResponse,
	UsergroupsDisableResponse,
	UsergroupsEnableResponse,
	UsergroupsListResponse,
	UsergroupsUpdateResponse,
	UsersGetPresenceResponse,
	UsersInfoResponse,
	UsersListResponse,
	UsersProfileGetResponse,
	UsersProfileSetResponse,
} from './endpoints/types';
export * from './error-handlers';
export { SlackSchema } from './schema';
