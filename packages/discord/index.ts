import type {
	AuthTypes,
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
import { packDiscordManagedCredentials } from './client';
import {
	Channels,
	GuildAssets,
	Guilds,
	Interactions,
	Invites,
	Members,
	Messages,
	Polls,
	Reactions,
	Roles,
	ScheduledEvents,
	Threads,
} from './endpoints';
import type {
	DiscordEndpointInputs,
	DiscordEndpointOutputs,
} from './endpoints/types';
import {
	DiscordEndpointInputSchemas,
	DiscordEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { DiscordSchema } from './schema';
import { InteractionWebhooks } from './webhooks';
import { matchDiscordTenantWebhook } from './webhooks/tenant-matcher';
import type {
	DiscordApplicationCommandInteraction,
	DiscordMessageComponentInteraction,
	DiscordModalSubmitInteraction,
	DiscordWebhookOutputs,
} from './webhooks/types';
import {
	DiscordApplicationCommandInteractionSchema,
	DiscordMessageComponentInteractionSchema,
	DiscordModalSubmitInteractionSchema,
	DiscordPingInteractionSchema,
} from './webhooks/types';

// ── Plugin Options ─────────────────────────────────────────────────────────────

export type DiscordPluginOptions = {
	/**
	 * Authentication method.
	 * - `api_key` (default): your own bot. The bot token is the API key.
	 * - `managed`: Corsair's shared bot, added to the tenant's server through
	 *   Hub. Every call goes through Hub, which holds the bot token and only
	 *   runs calls on the tenant's own servers. Needs `hub` in createCorsair().
	 */
	authType?: PickAuth<'api_key' | 'managed'>;
	/**
	 * Bot token for Discord API calls (e.g. "MTk4NjIyNDgzNDcxOTI1MjQ4.Cl2FDg...").
	 * If omitted the key manager is used to retrieve it. When set, it is used
	 * even with `authType: 'managed'`.
	 */
	key?: string;
	/**
	 * Ed25519 public key for verifying incoming interaction webhooks.
	 * Found in the Discord Developer Portal under Application > General Information.
	 * If omitted the key manager's webhook_signature store is used.
	 */
	publicKey?: string;
	/** Lifecycle hooks for API endpoints. */
	hooks?: InternalDiscordPlugin['hooks'];
	/** Lifecycle hooks for webhook handlers. */
	webhookHooks?: InternalDiscordPlugin['webhookHooks'];
	/** Custom error handlers (merged with built-in defaults). */
	errorHandlers?: CorsairErrorHandler;
	/**
	 * Permission configuration for the Discord plugin.
	 * Controls what the AI agent is allowed to do.
	 * Overrides use dot-notation paths from the Discord endpoint tree — invalid paths are type errors.
	 */
	permissions?: PluginPermissionsConfig<typeof discordEndpointsNested>;
};

// ── Context ────────────────────────────────────────────────────────────────────

export type DiscordContext = CorsairPluginContext<
	typeof DiscordSchema,
	DiscordPluginOptions
>;

export type DiscordKeyBuilderContext = KeyBuilderContext<DiscordPluginOptions>;

// ── Endpoint Types ─────────────────────────────────────────────────────────────

export type DiscordBoundEndpoints = BindEndpoints<
	typeof discordEndpointsNested
>;

type DiscordEndpoint<K extends keyof DiscordEndpointOutputs> = CorsairEndpoint<
	DiscordContext,
	DiscordEndpointInputs[K],
	DiscordEndpointOutputs[K]
>;

export type DiscordEndpoints = {
	messagesSend: DiscordEndpoint<'messagesSend'>;
	messagesReply: DiscordEndpoint<'messagesReply'>;
	messagesGet: DiscordEndpoint<'messagesGet'>;
	messagesList: DiscordEndpoint<'messagesList'>;
	messagesEdit: DiscordEndpoint<'messagesEdit'>;
	messagesDelete: DiscordEndpoint<'messagesDelete'>;
	messagesBulkDelete: DiscordEndpoint<'messagesBulkDelete'>;
	messagesCrosspost: DiscordEndpoint<'messagesCrosspost'>;
	messagesSearch: DiscordEndpoint<'messagesSearch'>;
	messagesListPins: DiscordEndpoint<'messagesListPins'>;
	messagesPin: DiscordEndpoint<'messagesPin'>;
	messagesUnpin: DiscordEndpoint<'messagesUnpin'>;
	pollsSend: DiscordEndpoint<'pollsSend'>;
	pollsEnd: DiscordEndpoint<'pollsEnd'>;
	pollsListVoters: DiscordEndpoint<'pollsListVoters'>;
	threadsCreate: DiscordEndpoint<'threadsCreate'>;
	threadsCreateFromMessage: DiscordEndpoint<'threadsCreateFromMessage'>;
	threadsCreateForumPost: DiscordEndpoint<'threadsCreateForumPost'>;
	threadsJoin: DiscordEndpoint<'threadsJoin'>;
	threadsLeave: DiscordEndpoint<'threadsLeave'>;
	threadsAddMember: DiscordEndpoint<'threadsAddMember'>;
	threadsRemoveMember: DiscordEndpoint<'threadsRemoveMember'>;
	threadsListMembers: DiscordEndpoint<'threadsListMembers'>;
	threadsModify: DiscordEndpoint<'threadsModify'>;
	threadsListActive: DiscordEndpoint<'threadsListActive'>;
	threadsListPublicArchived: DiscordEndpoint<'threadsListPublicArchived'>;
	threadsListPrivateArchived: DiscordEndpoint<'threadsListPrivateArchived'>;
	reactionsAdd: DiscordEndpoint<'reactionsAdd'>;
	reactionsRemove: DiscordEndpoint<'reactionsRemove'>;
	reactionsList: DiscordEndpoint<'reactionsList'>;
	guildsList: DiscordEndpoint<'guildsList'>;
	guildsGet: DiscordEndpoint<'guildsGet'>;
	channelsList: DiscordEndpoint<'channelsList'>;
	channelsGet: DiscordEndpoint<'channelsGet'>;
	channelsCreate: DiscordEndpoint<'channelsCreate'>;
	channelsModify: DiscordEndpoint<'channelsModify'>;
	channelsDelete: DiscordEndpoint<'channelsDelete'>;
	membersList: DiscordEndpoint<'membersList'>;
	membersGet: DiscordEndpoint<'membersGet'>;
	membersSearch: DiscordEndpoint<'membersSearch'>;
	membersAddRole: DiscordEndpoint<'membersAddRole'>;
	membersRemoveRole: DiscordEndpoint<'membersRemoveRole'>;
	membersTimeout: DiscordEndpoint<'membersTimeout'>;
	membersKick: DiscordEndpoint<'membersKick'>;
	membersBan: DiscordEndpoint<'membersBan'>;
	rolesList: DiscordEndpoint<'rolesList'>;
	rolesCreate: DiscordEndpoint<'rolesCreate'>;
	rolesModify: DiscordEndpoint<'rolesModify'>;
	scheduledEventsList: DiscordEndpoint<'scheduledEventsList'>;
	scheduledEventsGet: DiscordEndpoint<'scheduledEventsGet'>;
	scheduledEventsCreate: DiscordEndpoint<'scheduledEventsCreate'>;
	scheduledEventsModify: DiscordEndpoint<'scheduledEventsModify'>;
	scheduledEventsDelete: DiscordEndpoint<'scheduledEventsDelete'>;
	scheduledEventsEnd: DiscordEndpoint<'scheduledEventsEnd'>;
	scheduledEventsCancel: DiscordEndpoint<'scheduledEventsCancel'>;
	invitesCreate: DiscordEndpoint<'invitesCreate'>;
	invitesList: DiscordEndpoint<'invitesList'>;
	emojisList: DiscordEndpoint<'emojisList'>;
	stickersList: DiscordEndpoint<'stickersList'>;
	auditLogList: DiscordEndpoint<'auditLogList'>;
	interactionsEditOriginal: DiscordEndpoint<'interactionsEditOriginal'>;
	interactionsFollowUp: DiscordEndpoint<'interactionsFollowUp'>;
};

// ── Webhook Types ──────────────────────────────────────────────────────────────

type DiscordWebhook<
	K extends keyof DiscordWebhookOutputs,
	TEvent,
> = CorsairWebhook<DiscordContext, TEvent, DiscordWebhookOutputs[K]>;

export type DiscordWebhooks = {
	ping: DiscordWebhook<'ping', { type: 1 }>;
	applicationCommand: DiscordWebhook<
		'applicationCommand',
		DiscordApplicationCommandInteraction
	>;
	messageComponent: DiscordWebhook<
		'messageComponent',
		DiscordMessageComponentInteraction
	>;
	modalSubmit: DiscordWebhook<'modalSubmit', DiscordModalSubmitInteraction>;
};

export type DiscordBoundWebhooks = BindWebhooks<DiscordWebhooks>;

// ── Endpoint & Webhook Trees ───────────────────────────────────────────────────

const discordEndpointsNested = {
	messages: {
		send: Messages.send,
		reply: Messages.reply,
		get: Messages.get,
		list: Messages.list,
		edit: Messages.edit,
		delete: Messages.del,
		bulkDelete: Messages.bulkDelete,
		crosspost: Messages.crosspost,
		search: Messages.search,
		listPins: Messages.listPins,
		pin: Messages.pin,
		unpin: Messages.unpin,
	},
	polls: {
		send: Polls.send,
		end: Polls.end,
		listVoters: Polls.listVoters,
	},
	threads: {
		create: Threads.create,
		createFromMessage: Threads.createFromMessage,
		createForumPost: Threads.createForumPost,
		join: Threads.join,
		leave: Threads.leave,
		addMember: Threads.addMember,
		removeMember: Threads.removeMember,
		listMembers: Threads.listMembers,
		modify: Threads.modify,
		listActive: Threads.listActive,
		listPublicArchived: Threads.listPublicArchived,
		listPrivateArchived: Threads.listPrivateArchived,
	},
	reactions: {
		add: Reactions.add,
		remove: Reactions.remove,
		list: Reactions.list,
	},
	guilds: {
		list: Guilds.list,
		get: Guilds.get,
	},
	channels: {
		list: Channels.list,
		get: Channels.get,
		create: Channels.create,
		modify: Channels.modify,
		delete: Channels.del,
	},
	members: {
		list: Members.list,
		get: Members.get,
		search: Members.search,
		addRole: Members.addRole,
		removeRole: Members.removeRole,
		timeout: Members.timeout,
		kick: Members.kick,
		ban: Members.ban,
	},
	roles: {
		list: Roles.list,
		create: Roles.create,
		modify: Roles.modify,
	},
	scheduledEvents: {
		list: ScheduledEvents.list,
		get: ScheduledEvents.get,
		create: ScheduledEvents.create,
		modify: ScheduledEvents.modify,
		delete: ScheduledEvents.del,
		end: ScheduledEvents.end,
		cancel: ScheduledEvents.cancel,
	},
	invites: {
		create: Invites.create,
		list: Invites.list,
	},
	emojis: {
		list: GuildAssets.listEmojis,
	},
	stickers: {
		list: GuildAssets.listStickers,
	},
	auditLog: {
		list: GuildAssets.listAuditLog,
	},
	interactions: {
		editOriginal: Interactions.editOriginal,
		followUp: Interactions.followUp,
	},
} as const;

export const discordEndpointSchemas = {
	'messages.send': {
		input: DiscordEndpointInputSchemas.messagesSend,
		output: DiscordEndpointOutputSchemas.messagesSend,
	},
	'messages.reply': {
		input: DiscordEndpointInputSchemas.messagesReply,
		output: DiscordEndpointOutputSchemas.messagesReply,
	},
	'messages.get': {
		input: DiscordEndpointInputSchemas.messagesGet,
		output: DiscordEndpointOutputSchemas.messagesGet,
	},
	'messages.list': {
		input: DiscordEndpointInputSchemas.messagesList,
		output: DiscordEndpointOutputSchemas.messagesList,
	},
	'messages.edit': {
		input: DiscordEndpointInputSchemas.messagesEdit,
		output: DiscordEndpointOutputSchemas.messagesEdit,
	},
	'messages.delete': {
		input: DiscordEndpointInputSchemas.messagesDelete,
		output: DiscordEndpointOutputSchemas.messagesDelete,
	},
	'messages.bulkDelete': {
		input: DiscordEndpointInputSchemas.messagesBulkDelete,
		output: DiscordEndpointOutputSchemas.messagesBulkDelete,
	},
	'messages.crosspost': {
		input: DiscordEndpointInputSchemas.messagesCrosspost,
		output: DiscordEndpointOutputSchemas.messagesCrosspost,
	},
	'messages.search': {
		input: DiscordEndpointInputSchemas.messagesSearch,
		output: DiscordEndpointOutputSchemas.messagesSearch,
	},
	'messages.listPins': {
		input: DiscordEndpointInputSchemas.messagesListPins,
		output: DiscordEndpointOutputSchemas.messagesListPins,
	},
	'messages.pin': {
		input: DiscordEndpointInputSchemas.messagesPin,
		output: DiscordEndpointOutputSchemas.messagesPin,
	},
	'messages.unpin': {
		input: DiscordEndpointInputSchemas.messagesUnpin,
		output: DiscordEndpointOutputSchemas.messagesUnpin,
	},
	'polls.send': {
		input: DiscordEndpointInputSchemas.pollsSend,
		output: DiscordEndpointOutputSchemas.pollsSend,
	},
	'polls.end': {
		input: DiscordEndpointInputSchemas.pollsEnd,
		output: DiscordEndpointOutputSchemas.pollsEnd,
	},
	'polls.listVoters': {
		input: DiscordEndpointInputSchemas.pollsListVoters,
		output: DiscordEndpointOutputSchemas.pollsListVoters,
	},
	'threads.create': {
		input: DiscordEndpointInputSchemas.threadsCreate,
		output: DiscordEndpointOutputSchemas.threadsCreate,
	},
	'threads.createFromMessage': {
		input: DiscordEndpointInputSchemas.threadsCreateFromMessage,
		output: DiscordEndpointOutputSchemas.threadsCreateFromMessage,
	},
	'threads.createForumPost': {
		input: DiscordEndpointInputSchemas.threadsCreateForumPost,
		output: DiscordEndpointOutputSchemas.threadsCreateForumPost,
	},
	'threads.join': {
		input: DiscordEndpointInputSchemas.threadsJoin,
		output: DiscordEndpointOutputSchemas.threadsJoin,
	},
	'threads.leave': {
		input: DiscordEndpointInputSchemas.threadsLeave,
		output: DiscordEndpointOutputSchemas.threadsLeave,
	},
	'threads.addMember': {
		input: DiscordEndpointInputSchemas.threadsAddMember,
		output: DiscordEndpointOutputSchemas.threadsAddMember,
	},
	'threads.removeMember': {
		input: DiscordEndpointInputSchemas.threadsRemoveMember,
		output: DiscordEndpointOutputSchemas.threadsRemoveMember,
	},
	'threads.listMembers': {
		input: DiscordEndpointInputSchemas.threadsListMembers,
		output: DiscordEndpointOutputSchemas.threadsListMembers,
	},
	'threads.modify': {
		input: DiscordEndpointInputSchemas.threadsModify,
		output: DiscordEndpointOutputSchemas.threadsModify,
	},
	'threads.listActive': {
		input: DiscordEndpointInputSchemas.threadsListActive,
		output: DiscordEndpointOutputSchemas.threadsListActive,
	},
	'threads.listPublicArchived': {
		input: DiscordEndpointInputSchemas.threadsListPublicArchived,
		output: DiscordEndpointOutputSchemas.threadsListPublicArchived,
	},
	'threads.listPrivateArchived': {
		input: DiscordEndpointInputSchemas.threadsListPrivateArchived,
		output: DiscordEndpointOutputSchemas.threadsListPrivateArchived,
	},
	'reactions.add': {
		input: DiscordEndpointInputSchemas.reactionsAdd,
		output: DiscordEndpointOutputSchemas.reactionsAdd,
	},
	'reactions.remove': {
		input: DiscordEndpointInputSchemas.reactionsRemove,
		output: DiscordEndpointOutputSchemas.reactionsRemove,
	},
	'reactions.list': {
		input: DiscordEndpointInputSchemas.reactionsList,
		output: DiscordEndpointOutputSchemas.reactionsList,
	},
	'guilds.list': {
		input: DiscordEndpointInputSchemas.guildsList,
		output: DiscordEndpointOutputSchemas.guildsList,
	},
	'guilds.get': {
		input: DiscordEndpointInputSchemas.guildsGet,
		output: DiscordEndpointOutputSchemas.guildsGet,
	},
	'channels.list': {
		input: DiscordEndpointInputSchemas.channelsList,
		output: DiscordEndpointOutputSchemas.channelsList,
	},
	'channels.get': {
		input: DiscordEndpointInputSchemas.channelsGet,
		output: DiscordEndpointOutputSchemas.channelsGet,
	},
	'channels.create': {
		input: DiscordEndpointInputSchemas.channelsCreate,
		output: DiscordEndpointOutputSchemas.channelsCreate,
	},
	'channels.modify': {
		input: DiscordEndpointInputSchemas.channelsModify,
		output: DiscordEndpointOutputSchemas.channelsModify,
	},
	'channels.delete': {
		input: DiscordEndpointInputSchemas.channelsDelete,
		output: DiscordEndpointOutputSchemas.channelsDelete,
	},
	'members.list': {
		input: DiscordEndpointInputSchemas.membersList,
		output: DiscordEndpointOutputSchemas.membersList,
	},
	'members.get': {
		input: DiscordEndpointInputSchemas.membersGet,
		output: DiscordEndpointOutputSchemas.membersGet,
	},
	'members.search': {
		input: DiscordEndpointInputSchemas.membersSearch,
		output: DiscordEndpointOutputSchemas.membersSearch,
	},
	'members.addRole': {
		input: DiscordEndpointInputSchemas.membersAddRole,
		output: DiscordEndpointOutputSchemas.membersAddRole,
	},
	'members.removeRole': {
		input: DiscordEndpointInputSchemas.membersRemoveRole,
		output: DiscordEndpointOutputSchemas.membersRemoveRole,
	},
	'members.timeout': {
		input: DiscordEndpointInputSchemas.membersTimeout,
		output: DiscordEndpointOutputSchemas.membersTimeout,
	},
	'members.kick': {
		input: DiscordEndpointInputSchemas.membersKick,
		output: DiscordEndpointOutputSchemas.membersKick,
	},
	'members.ban': {
		input: DiscordEndpointInputSchemas.membersBan,
		output: DiscordEndpointOutputSchemas.membersBan,
	},
	'roles.list': {
		input: DiscordEndpointInputSchemas.rolesList,
		output: DiscordEndpointOutputSchemas.rolesList,
	},
	'roles.create': {
		input: DiscordEndpointInputSchemas.rolesCreate,
		output: DiscordEndpointOutputSchemas.rolesCreate,
	},
	'roles.modify': {
		input: DiscordEndpointInputSchemas.rolesModify,
		output: DiscordEndpointOutputSchemas.rolesModify,
	},
	'scheduledEvents.list': {
		input: DiscordEndpointInputSchemas.scheduledEventsList,
		output: DiscordEndpointOutputSchemas.scheduledEventsList,
	},
	'scheduledEvents.get': {
		input: DiscordEndpointInputSchemas.scheduledEventsGet,
		output: DiscordEndpointOutputSchemas.scheduledEventsGet,
	},
	'scheduledEvents.create': {
		input: DiscordEndpointInputSchemas.scheduledEventsCreate,
		output: DiscordEndpointOutputSchemas.scheduledEventsCreate,
	},
	'scheduledEvents.modify': {
		input: DiscordEndpointInputSchemas.scheduledEventsModify,
		output: DiscordEndpointOutputSchemas.scheduledEventsModify,
	},
	'scheduledEvents.delete': {
		input: DiscordEndpointInputSchemas.scheduledEventsDelete,
		output: DiscordEndpointOutputSchemas.scheduledEventsDelete,
	},
	'scheduledEvents.end': {
		input: DiscordEndpointInputSchemas.scheduledEventsEnd,
		output: DiscordEndpointOutputSchemas.scheduledEventsEnd,
	},
	'scheduledEvents.cancel': {
		input: DiscordEndpointInputSchemas.scheduledEventsCancel,
		output: DiscordEndpointOutputSchemas.scheduledEventsCancel,
	},
	'invites.create': {
		input: DiscordEndpointInputSchemas.invitesCreate,
		output: DiscordEndpointOutputSchemas.invitesCreate,
	},
	'invites.list': {
		input: DiscordEndpointInputSchemas.invitesList,
		output: DiscordEndpointOutputSchemas.invitesList,
	},
	'emojis.list': {
		input: DiscordEndpointInputSchemas.emojisList,
		output: DiscordEndpointOutputSchemas.emojisList,
	},
	'stickers.list': {
		input: DiscordEndpointInputSchemas.stickersList,
		output: DiscordEndpointOutputSchemas.stickersList,
	},
	'auditLog.list': {
		input: DiscordEndpointInputSchemas.auditLogList,
		output: DiscordEndpointOutputSchemas.auditLogList,
	},
	'interactions.editOriginal': {
		input: DiscordEndpointInputSchemas.interactionsEditOriginal,
		output: DiscordEndpointOutputSchemas.interactionsEditOriginal,
	},
	'interactions.followUp': {
		input: DiscordEndpointInputSchemas.interactionsFollowUp,
		output: DiscordEndpointOutputSchemas.interactionsFollowUp,
	},
} as const;

const discordWebhooksNested = {
	interactions: {
		ping: InteractionWebhooks.ping,
		applicationCommand: InteractionWebhooks.applicationCommand,
		messageComponent: InteractionWebhooks.messageComponent,
		modalSubmit: InteractionWebhooks.modalSubmit,
	},
} as const;

// ── Auth ───────────────────────────────────────────────────────────────────────

const discordWebhookSchemas = {
	'interactions.ping': {
		description: 'Discord sends a PING to verify the endpoint is live',
		payload: DiscordPingInteractionSchema,
		response: DiscordPingInteractionSchema,
	},
	'interactions.applicationCommand': {
		description: 'A user invoked a slash command or context-menu action',
		payload: DiscordApplicationCommandInteractionSchema,
		response: DiscordApplicationCommandInteractionSchema,
	},
	'interactions.messageComponent': {
		description: 'A user clicked a button or selected a menu option',
		payload: DiscordMessageComponentInteractionSchema,
		response: DiscordMessageComponentInteractionSchema,
	},
	'interactions.modalSubmit': {
		description: 'A user submitted a modal dialog',
		payload: DiscordModalSubmitInteractionSchema,
		response: DiscordModalSubmitInteractionSchema,
	},
} as const;

const defaultAuthType: AuthTypes = 'api_key' as const;

/**
 * Risk-level metadata for each Discord endpoint.
 * Used by the MCP server permission system to decide allow / deny / require_approval.
 */
const discordEndpointMeta = {
	'messages.send': {
		riskLevel: 'destructive',
		description:
			'Send a message to a channel. Text is capped at 2000 characters and mentions ping nobody unless allowed_mentions says so. Needs SEND_MESSAGES (SEND_MESSAGES_IN_THREADS in a thread)',
	},
	'messages.reply': {
		riskLevel: 'destructive',
		description:
			'Reply to a message. By default pings only the author replied to. Needs SEND_MESSAGES and READ_MESSAGE_HISTORY',
	},
	'messages.get': {
		riskLevel: 'read',
		description:
			'Get a specific message. Needs VIEW_CHANNEL and READ_MESSAGE_HISTORY',
	},
	'messages.list': {
		riskLevel: 'read',
		description:
			'List messages in a channel, newest first (page with before/after/around, limit up to 100). Needs VIEW_CHANNEL and READ_MESSAGE_HISTORY',
	},
	'messages.edit': {
		riskLevel: 'write',
		description:
			'Edit a message the bot sent. Mentions ping nobody unless allowed_mentions says so',
	},
	'messages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Permanently delete a message. Deleting someone else's message needs MANAGE_MESSAGES",
	},
	'messages.bulkDelete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete 2-100 messages at once, none older than 2 weeks. Needs MANAGE_MESSAGES',
	},
	'messages.crosspost': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Publish a message from an announcement channel to every server that follows it. Needs SEND_MESSAGES for the bot's own messages, MANAGE_MESSAGES for others",
	},
	'messages.search': {
		riskLevel: 'read',
		description:
			"Search a server's messages by text, author, channel, mentions or attachments (up to 25 per page, page with offset). Needs READ_MESSAGE_HISTORY; Discord limits it by the app's MESSAGE_CONTENT privileged intent",
	},
	'messages.listPins': {
		riskLevel: 'read',
		description:
			'List pinned messages in a channel, newest pin first (up to 50 per page; next page: before = last pinned_at). Needs VIEW_CHANNEL and READ_MESSAGE_HISTORY',
	},
	'messages.pin': {
		riskLevel: 'write',
		description: 'Pin a message. Needs PIN_MESSAGES',
	},
	'messages.unpin': {
		riskLevel: 'write',
		description: 'Unpin a message. Needs PIN_MESSAGES',
	},
	'polls.send': {
		riskLevel: 'destructive',
		description:
			'Post a poll: a question with up to 10 answers, open for up to 32 days. Needs SEND_MESSAGES and SEND_POLLS',
	},
	'polls.end': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"End one of the bot's polls now; it can't be reopened. Apps can only end their own polls",
	},
	'polls.listVoters': {
		riskLevel: 'read',
		description:
			'List the users who voted for one answer of a poll (page with after, limit up to 100). Needs VIEW_CHANNEL and READ_MESSAGE_HISTORY',
	},
	'threads.create': {
		riskLevel: 'write',
		description:
			'Create a thread without a starter message (type 11 public, 12 private; Discord defaults to private). Needs CREATE_PUBLIC_THREADS or CREATE_PRIVATE_THREADS',
	},
	'threads.createFromMessage': {
		riskLevel: 'write',
		description:
			'Start a thread from an existing message. Needs CREATE_PUBLIC_THREADS',
	},
	'threads.createForumPost': {
		riskLevel: 'destructive',
		description:
			'Create a post in a forum or media channel: a thread with its first message and tags. Needs SEND_MESSAGES',
	},
	'threads.join': {
		riskLevel: 'write',
		description: 'Add the bot to a thread. The thread must not be archived',
	},
	'threads.leave': {
		riskLevel: 'write',
		description:
			'Remove the bot from a thread. The thread must not be archived',
	},
	'threads.addMember': {
		riskLevel: 'write',
		description:
			'Add a member to a thread. The thread must not be archived. Needs SEND_MESSAGES_IN_THREADS in the thread',
	},
	'threads.removeMember': {
		riskLevel: 'write',
		description:
			'Remove a member from a thread. The thread must not be archived. Needs MANAGE_THREADS, or being the creator of a private thread',
	},
	'threads.listMembers': {
		riskLevel: 'read',
		description:
			"List a thread's members (with_member adds member details and paging with after/limit). Needs the GUILD_MEMBERS privileged intent",
	},
	'threads.modify': {
		riskLevel: 'write',
		description:
			'Rename, archive, lock, retag or set slowmode on a thread. Archiving or locking needs MANAGE_THREADS; unarchiving an unlocked thread needs SEND_MESSAGES',
	},
	'threads.listActive': {
		riskLevel: 'read',
		description: 'List the active threads in a server that the bot can see',
	},
	'threads.listPublicArchived': {
		riskLevel: 'read',
		description:
			'List archived public threads in a channel, newest first (next page: before = last archive_timestamp). Needs READ_MESSAGE_HISTORY',
	},
	'threads.listPrivateArchived': {
		riskLevel: 'read',
		description:
			'List archived private threads in a channel, newest first (next page: before = last archive_timestamp). Needs READ_MESSAGE_HISTORY and MANAGE_THREADS',
	},
	'reactions.add': {
		riskLevel: 'write',
		description:
			'Add a reaction to a message. Needs READ_MESSAGE_HISTORY, and ADD_REACTIONS when nobody has used that emoji on the message yet',
	},
	'reactions.remove': {
		riskLevel: 'write',
		description: "Remove the bot's own reaction from a message",
	},
	'reactions.list': {
		riskLevel: 'read',
		description:
			'List users who reacted with an emoji (page with after, limit up to 100)',
	},
	'guilds.list': {
		riskLevel: 'read',
		description:
			"List the servers the bot is in (with Corsair's shared bot, only your own servers)",
	},
	'guilds.get': {
		riskLevel: 'read',
		description: 'Get info about a server',
	},
	'channels.list': {
		riskLevel: 'read',
		description:
			"List a server's channels (not threads); channels the bot can't see are left out",
	},
	'channels.get': {
		riskLevel: 'read',
		description:
			'Get a channel or thread, including forum tags and thread details',
	},
	'channels.create': {
		riskLevel: 'write',
		description:
			'Create a text, voice, forum or announcement channel or a category. Needs MANAGE_CHANNELS (MANAGE_ROLES to set permission overwrites)',
	},
	'channels.modify': {
		riskLevel: 'write',
		description:
			"Change a channel's name, topic, category, slowmode, permissions or forum tags. Needs MANAGE_CHANNELS (MANAGE_ROLES for permission overwrites); use threads.modify for threads",
	},
	'channels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Permanently delete a channel; a server channel can't be restored. Needs MANAGE_CHANNELS (MANAGE_THREADS for a thread)",
	},
	'members.list': {
		riskLevel: 'read',
		description:
			"List a server's members (page with after = last user id, limit up to 1000). Needs the GUILD_MEMBERS privileged intent",
	},
	'members.get': {
		riskLevel: 'read',
		description: 'Get info about a server member',
	},
	'members.search': {
		riskLevel: 'read',
		description:
			'Find members whose username or nickname starts with the query (up to 1000)',
	},
	'members.addRole': {
		riskLevel: 'write',
		description:
			"Give a member a role. Needs MANAGE_ROLES, and the role must be below the bot's highest role",
	},
	'members.removeRole': {
		riskLevel: 'write',
		description: 'Take a role from a member. Needs MANAGE_ROLES',
	},
	'members.timeout': {
		riskLevel: 'destructive',
		description:
			'Time a member out (no messages, reactions or voice) until a time up to 28 days ahead, or lift a timeout with null. Needs MODERATE_MEMBERS',
	},
	'members.kick': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a member from the server (they can rejoin with an invite). Needs KICK_MEMBERS',
	},
	'members.ban': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Ban a user from the server, optionally deleting up to 7 days of their messages. Needs BAN_MEMBERS',
	},
	'roles.list': {
		riskLevel: 'read',
		description: "List a server's roles",
	},
	'roles.create': {
		riskLevel: 'write',
		description:
			'Create a role. Needs MANAGE_ROLES; the bot can only grant permissions it has',
	},
	'roles.modify': {
		riskLevel: 'write',
		description:
			"Change a role's name, colors, permissions or display settings. Needs MANAGE_ROLES",
	},
	'scheduledEvents.list': {
		riskLevel: 'read',
		description: "List a server's scheduled events",
	},
	'scheduledEvents.get': {
		riskLevel: 'read',
		description: 'Get a scheduled event',
	},
	'scheduledEvents.create': {
		riskLevel: 'write',
		description:
			'Schedule an event in a stage or voice channel, or somewhere else (external). Needs CREATE_EVENTS, plus channel permissions for stage and voice events',
	},
	'scheduledEvents.modify': {
		riskLevel: 'write',
		description:
			"Change a scheduled event's name, time, place or description, or start it (status 2). Ending or cancelling is scheduledEvents.end / scheduledEvents.cancel. Needs MANAGE_EVENTS, or CREATE_EVENTS for the bot's own events",
	},
	'scheduledEvents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a scheduled event. Needs MANAGE_EVENTS, or CREATE_EVENTS for the bot's own events",
	},
	'scheduledEvents.end': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"End an active event now (status 3, completed); it can't be restarted. Needs MANAGE_EVENTS, or CREATE_EVENTS for the bot's own events",
	},
	'scheduledEvents.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Cancel an event that hasn't started (status 4, canceled); it can't be brought back. Needs MANAGE_EVENTS, or CREATE_EVENTS for the bot's own events",
	},
	'invites.create': {
		riskLevel: 'write',
		description:
			'Create an invite link to a channel (by default it expires in 24 hours with unlimited uses). Needs CREATE_INSTANT_INVITE',
	},
	'invites.list': {
		riskLevel: 'read',
		description:
			"List a server's invites. Needs MANAGE_GUILD or VIEW_AUDIT_LOG",
	},
	'emojis.list': {
		riskLevel: 'read',
		description: "List a server's custom emojis",
	},
	'stickers.list': {
		riskLevel: 'read',
		description: "List a server's custom stickers",
	},
	'auditLog.list': {
		riskLevel: 'read',
		description:
			"Read a server's audit log, filtered by user or action type (limit up to 100). With no cursor or with before (an entry id) entries come newest first; with after they come oldest first. Needs VIEW_AUDIT_LOG",
	},
	'interactions.editOriginal': {
		riskLevel: 'write',
		description:
			'Replace the first reply to a slash command, button, select or modal: after a command, the "thinking" placeholder; after a button or select, the message it is on. Pass the interaction event\'s application_id and token; it works for 15 minutes. Mentions ping nobody unless allowed_mentions says so',
	},
	'interactions.followUp': {
		riskLevel: 'destructive',
		description:
			"Send another message in answer to a slash command, button, select or modal (flags 64: only the person who used it sees it). Pass the interaction event's application_id and token; it works for 15 minutes",
	},
} satisfies RequiredPluginEndpointMeta<typeof discordEndpointsNested>;

export const discordAuthConfig = {
	api_key: {
		account: ['guild_id'] as const,
	},
	// Hub knows which servers a managed tenant installed the bot in, so
	// guild_id is optional there (calls pass it per operation).
	managed: {
		account: ['guild_id'] as const,
	},
} as const satisfies PluginAuthConfig;

// ── Plugin Type Hierarchy ──────────────────────────────────────────────────────

export type BaseDiscordPlugin<T extends DiscordPluginOptions> = CorsairPlugin<
	'discord',
	typeof DiscordSchema,
	typeof discordEndpointsNested,
	typeof discordWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalDiscordPlugin = BaseDiscordPlugin<DiscordPluginOptions>;

export type ExternalDiscordPlugin<T extends DiscordPluginOptions> =
	BaseDiscordPlugin<T>;

// ── Plugin Factory ─────────────────────────────────────────────────────────────

export function discord<const T extends DiscordPluginOptions>(
	incomingOptions: DiscordPluginOptions & T = {} as DiscordPluginOptions & T,
): ExternalDiscordPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};

	return {
		id: 'discord',
		authConfig: discordAuthConfig,
		schema: DiscordSchema,
		options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: discordEndpointsNested,
		webhooks: discordWebhooksNested,
		endpointMeta: discordEndpointMeta,
		endpointSchemas: discordEndpointSchemas,
		webhookSchemas: discordWebhookSchemas,

		/**
		 * Identifies incoming Discord interaction webhooks.
		 *
		 * Discord does not send an explicit "X-Discord-*" header, so we fingerprint
		 * the request using two signals:
		 *   1. Both Ed25519 signature headers must be present (Discord-specific names).
		 *   2. The body must look like a Discord interaction object: it must have an
		 *      `application_id` string (a Discord snowflake) and a numeric `type`
		 *      in the range 1–5 (PING → MODAL_SUBMIT).
		 */
		pluginWebhookMatcher: ({ body, headers }) => {
			if (
				!headers['x-signature-ed25519'] ||
				!headers['x-signature-timestamp']
			) {
				return false;
			}

			try {
				const parsedBody =
					typeof body === 'string'
						? (JSON.parse(body) as Record<string, unknown>)
						: (body as Record<string, unknown>);

				return (
					typeof parsedBody?.application_id === 'string' &&
					typeof parsedBody?.type === 'number' &&
					parsedBody.type >= 1 &&
					parsedBody.type <= 5
				);
			} catch {
				return false;
			}
		},
		pluginTenantWebhookMatcher: matchDiscordTenantWebhook,

		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},

		/**
		 * Resolves the credential for the calling context:
		 *
		 * - source === 'webhook'  → Ed25519 public key for interaction signature verification
		 * - source === 'endpoint' → a bot token (`api_key`, sent as "Bot <token>"), or
		 *   for `managed` the Hub config and tenant packed as JSON. Managed mode
		 *   fetches no token: Hub holds the shared bot's token and makes the call.
		 */
		keyBuilder: async (ctx: DiscordKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (options.publicKey) return options.publicKey;
				const res = await ctx.keys.get_webhook_signature();
				return res ?? '';
			}

			if (source === 'endpoint') {
				if (options.key) return options.key;
				if (ctx.authType === 'api_key') {
					const res = await ctx.keys.get_api_key();
					return res ?? '';
				}
				if (ctx.authType === 'managed') {
					if (!ctx.hub) {
						throw new AuthMissingError(
							'discord',
							'managed',
							"[auth-missing:discord:managed]: Corsair's shared Discord bot runs through Hub. Pass hub: { ... } to createCorsair(), or use authType 'api_key' with your own bot token.",
						);
					}
					return packDiscordManagedCredentials({
						hub: ctx.hub,
						tenantId: ctx.tenantId,
					});
				}
			}

			throw new AuthMissingError('discord', ctx.authType);
		},
	} satisfies InternalDiscordPlugin;
}

// ── Type Exports ───────────────────────────────────────────────────────────────

export type {
	DiscordCredentials,
	DiscordManagedCredentials,
	DiscordManagedProxyRequest,
	DiscordRequestOptions,
} from './client';
export { DiscordAPIError, discordRetryAfterMs } from './client';
export type {
	Attachment,
	AuditLog,
	AuditLogEntry,
	AuditLogListInput,
	Channel,
	ChannelsCreateInput,
	ChannelsDeleteInput,
	ChannelsGetInput,
	ChannelsListInput,
	ChannelsModifyInput,
	DiscordEndpointInputs,
	DiscordEndpointOutputs,
	DiscordUser,
	Embed,
	Emoji,
	EmojisListInput,
	ForumPost,
	ForumTag,
	Guild,
	GuildMember,
	GuildsGetInput,
	GuildsListInput,
	InteractionsEditOriginalInput,
	InteractionsFollowUpInput,
	Invite,
	InvitesCreateInput,
	InvitesListInput,
	MembersAddRoleInput,
	MembersBanInput,
	MembersGetInput,
	MembersKickInput,
	MembersListInput,
	MembersRemoveRoleInput,
	MembersSearchInput,
	MembersTimeoutInput,
	Message,
	MessageReference,
	MessageSearchResult,
	MessagesBulkDeleteInput,
	MessagesCrosspostInput,
	MessagesDeleteInput,
	MessagesEditInput,
	MessagesGetInput,
	MessagesListInput,
	MessagesListPinsInput,
	MessagesPinInput,
	MessagesReplyInput,
	MessagesSearchInput,
	MessagesSendInput,
	MessagesUnpinInput,
	PartialGuild,
	PermissionOverwrite,
	PinsList,
	Poll,
	PollCreateRequest,
	PollsEndInput,
	PollsListVotersInput,
	PollsSendInput,
	ReactionsAddInput,
	ReactionsListInput,
	ReactionsRemoveInput,
	Role,
	RolesCreateInput,
	RolesListInput,
	RolesModifyInput,
	ScheduledEvent,
	ScheduledEventsCancelInput,
	ScheduledEventsCreateInput,
	ScheduledEventsDeleteInput,
	ScheduledEventsEndInput,
	ScheduledEventsGetInput,
	ScheduledEventsListInput,
	ScheduledEventsModifyInput,
	Sticker,
	StickersListInput,
	SuccessResponse,
	ThreadList,
	ThreadMember,
	ThreadsAddMemberInput,
	ThreadsCreateForumPostInput,
	ThreadsCreateFromMessageInput,
	ThreadsCreateInput,
	ThreadsJoinInput,
	ThreadsLeaveInput,
	ThreadsListActiveInput,
	ThreadsListArchivedInput,
	ThreadsListMembersInput,
	ThreadsModifyInput,
	ThreadsRemoveMemberInput,
} from './endpoints/types';
export type {
	ApplicationCommandData,
	ApplicationCommandOption,
	DiscordApplicationCommandInteraction,
	DiscordGuildMemberPartial,
	DiscordInteraction,
	DiscordInteractionTypeValue,
	DiscordMessageComponentInteraction,
	DiscordMessagePartial,
	DiscordModalSubmitInteraction,
	DiscordPingInteraction,
	DiscordWebhookOutputs,
	MessageComponentData,
	ModalSubmitData,
} from './webhooks/types';
