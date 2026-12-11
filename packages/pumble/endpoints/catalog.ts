// Generated with endpoints/operation-types.ts from Pumble's OpenAPI spec:
// one entry per operation in pumble-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { pumbleSchemaEntry } from './openapi-schema';
import { createPumbleOperation as op } from './operations';

export const pumbleEndpointsNested = {
	channels: {
		addUsers: op('channels.addUsers'),
		create: op('channels.create'),
		get: op('channels.get'),
		list: op('channels.list'),
		removeUser: op('channels.removeUser'),
	},
	messages: {
		delete: op('messages.delete'),
		get: op('messages.get'),
		list: op('messages.list'),
		listReplies: op('messages.listReplies'),
		reply: op('messages.reply'),
		search: op('messages.search'),
		send: op('messages.send'),
		sendDirect: op('messages.sendDirect'),
		sendGroupDirect: op('messages.sendGroupDirect'),
		update: op('messages.update'),
	},
	reactions: {
		add: op('reactions.add'),
		remove: op('reactions.remove'),
	},
	scheduledMessages: {
		create: op('scheduledMessages.create'),
		delete: op('scheduledMessages.delete'),
		get: op('scheduledMessages.get'),
		list: op('scheduledMessages.list'),
		update: op('scheduledMessages.update'),
	},
	userGroups: {
		list: op('userGroups.list'),
	},
	users: {
		list: op('users.list'),
		me: op('users.me'),
		setCustomStatus: op('users.setCustomStatus'),
	},
} as const;

export const pumbleEndpointSchemas = {
	'channels.addUsers': pumbleSchemaEntry('channels.addUsers'),
	'channels.create': pumbleSchemaEntry('channels.create'),
	'channels.get': pumbleSchemaEntry('channels.get'),
	'channels.list': pumbleSchemaEntry('channels.list'),
	'channels.removeUser': pumbleSchemaEntry('channels.removeUser'),
	'messages.delete': pumbleSchemaEntry('messages.delete'),
	'messages.get': pumbleSchemaEntry('messages.get'),
	'messages.list': pumbleSchemaEntry('messages.list'),
	'messages.listReplies': pumbleSchemaEntry('messages.listReplies'),
	'messages.reply': pumbleSchemaEntry('messages.reply'),
	'messages.search': pumbleSchemaEntry('messages.search'),
	'messages.send': pumbleSchemaEntry('messages.send'),
	'messages.sendDirect': pumbleSchemaEntry('messages.sendDirect'),
	'messages.sendGroupDirect': pumbleSchemaEntry('messages.sendGroupDirect'),
	'messages.update': pumbleSchemaEntry('messages.update'),
	'reactions.add': pumbleSchemaEntry('reactions.add'),
	'reactions.remove': pumbleSchemaEntry('reactions.remove'),
	'scheduledMessages.create': pumbleSchemaEntry('scheduledMessages.create'),
	'scheduledMessages.delete': pumbleSchemaEntry('scheduledMessages.delete'),
	'scheduledMessages.get': pumbleSchemaEntry('scheduledMessages.get'),
	'scheduledMessages.list': pumbleSchemaEntry('scheduledMessages.list'),
	'scheduledMessages.update': pumbleSchemaEntry('scheduledMessages.update'),
	'userGroups.list': pumbleSchemaEntry('userGroups.list'),
	'users.list': pumbleSchemaEntry('users.list'),
	'users.me': pumbleSchemaEntry('users.me'),
	'users.setCustomStatus': pumbleSchemaEntry('users.setCustomStatus'),
} satisfies RequiredPluginEndpointSchemas<typeof pumbleEndpointsNested>;

export const pumbleEndpointMeta = {
	'channels.addUsers': {
		riskLevel: 'destructive',
		description:
			'Adds users to a channel. Pumble refuses to add its own Pumblebot (403). They are notified and see the channel and its history.',
	},
	'channels.create': {
		riskLevel: 'destructive',
		description:
			'Creates a public or private channel. Workspace members can see a public channel, and the API has no route to delete or archive it.',
	},
	'channels.get': {
		riskLevel: 'read',
		description:
			'Returns one channel, by id or name, with its member ids and pinned messages.',
	},
	'channels.list': {
		riskLevel: 'read',
		description:
			"Lists the channels the key's user can see (public, private, direct and self), each with its member ids and pinned messages.",
	},
	'channels.removeUser': {
		riskLevel: 'destructive',
		description:
			'Removes a user from a channel. The user stops seeing the channel; channels.addUsers brings them back.',
	},
	'messages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a message. The message and its text are gone for everyone.',
	},
	'messages.get': {
		riskLevel: 'read',
		description:
			'Returns one message with its reactions, files, link previews and thread info.',
	},
	'messages.list': {
		riskLevel: 'read',
		description:
			'Lists messages in a channel, with hasMoreBefore and hasMoreAfter for paging. Paging: pass a message id as cursor with strategy BEFORE (older) or AFTER (newer).',
	},
	'messages.listReplies': {
		riskLevel: 'read',
		description: "Lists the replies in a message's thread.",
	},
	'messages.reply': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Replies in the thread of a message. Everyone following the thread sees it and may be notified.',
	},
	'messages.search': {
		riskLevel: 'read',
		description:
			'Searches messages by text, author ids and channel ids; send at least one of text, from or in. Pumble does not answer a search with none of them, so the plugin refuses it before sending.',
	},
	'messages.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Posts a message in a channel, by channel id or name, as the key's user or as the addon bot (asBot). Everyone in the channel sees it and may be notified; deleting it later does not take back a notification.",
	},
	'messages.sendDirect': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Sends a direct message to one user, by user id or email. The user sees it and is notified.',
	},
	'messages.sendGroupDirect': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Sends a group direct message to several users, by user ids or emails. Every participant sees it and is notified.',
	},
	'messages.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Replaces the text of a message the key's user posted. Everyone in the channel sees the new text; the old text is not kept.",
	},
	'reactions.add': {
		riskLevel: 'write',
		description: "Adds an emoji reaction to a message as the key's user.",
	},
	'reactions.remove': {
		riskLevel: 'destructive',
		description:
			"Removes the key user's emoji reaction from a message. reactions.add puts it back.",
	},
	'scheduledMessages.create': {
		riskLevel: 'destructive',
		description:
			'Schedules a message in a channel for a time in epoch milliseconds. Pumble posts it in the channel at sendAt, where everyone sees it, unless it is deleted first.',
	},
	'scheduledMessages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a scheduled message before Pumble posts it. Pumble will not post it.',
	},
	'scheduledMessages.get': {
		riskLevel: 'read',
		description: 'Returns one scheduled message: its channel, text and sendAt.',
	},
	'scheduledMessages.list': {
		riskLevel: 'read',
		description:
			"Lists the caller's pending scheduled messages, in one channel or all of them. Leave out limit to get every pending scheduled message in one answer. Pumble also takes limit with cursor (the id of a scheduled message), but those pages were unreliable when tested: hasMore came back false while messages remained.",
	},
	'scheduledMessages.update': {
		riskLevel: 'destructive',
		description:
			"Changes a scheduled message's text, channel or time; send all three again. Changes what Pumble posts at sendAt; the old text is not kept.",
	},
	'userGroups.list': {
		riskLevel: 'read',
		description:
			'Lists the user groups of the workspace (their handle, members and description), in one answer.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Lists every user of the workspace (bots included), in one answer with no paging.',
	},
	'users.me': {
		riskLevel: 'read',
		description:
			'Returns the user the API key acts as: id, name, email, role, time zone and custom status.',
	},
	'users.setCustomStatus': {
		riskLevel: 'write',
		description:
			'Sets the custom status (emoji and text) of the user the key acts as, with when it clears. Pumble requires expiresAt whatever expiration says. There is no route to clear a status apart from setting one that expires; users.me reads it.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof pumbleEndpointsNested>;
