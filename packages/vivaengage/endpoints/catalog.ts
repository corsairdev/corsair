// Generated with endpoints/operation-types.ts from the VivaEngage API reference:
// one entry per operation in vivaengage-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { vivaengageSchemaEntry } from './openapi-schema';
import { createVivaEngageOperation as op } from './operations';

export const vivaengageEndpointsNested = {
	groups: {
		listForUser: op('groups.listForUser'),
	},
	memberships: {
		add: op('memberships.add'),
		remove: op('memberships.remove'),
	},
	messages: {
		delete: op('messages.delete'),
		like: op('messages.like'),
		list: op('messages.list'),
		listAboutTopic: op('messages.listAboutTopic'),
		listFeed: op('messages.listFeed'),
		listFollowing: op('messages.listFollowing'),
		listInGroup: op('messages.listInGroup'),
		listInThread: op('messages.listInThread'),
		listPrivate: op('messages.listPrivate'),
		listReceived: op('messages.listReceived'),
		listSent: op('messages.listSent'),
		listTop: op('messages.listTop'),
		send: op('messages.send'),
		unlike: op('messages.unlike'),
	},
	networks: {
		getCurrent: op('networks.getCurrent'),
	},
	search: {
		query: op('search.query'),
	},
	subscriptions: {
		listForTopic: op('subscriptions.listForTopic'),
	},
	threads: {
		get: op('threads.get'),
	},
	topics: {
		get: op('topics.get'),
	},
	users: {
		delete: op('users.delete'),
		get: op('users.get'),
		getCurrent: op('users.getCurrent'),
		list: op('users.list'),
		listByEmail: op('users.listByEmail'),
		listInGroup: op('users.listInGroup'),
		listReactions: op('users.listReactions'),
	},
} as const;

export const vivaengageEndpointSchemas = {
	'groups.listForUser': vivaengageSchemaEntry('groups.listForUser'),
	'memberships.add': vivaengageSchemaEntry('memberships.add'),
	'memberships.remove': vivaengageSchemaEntry('memberships.remove'),
	'messages.delete': vivaengageSchemaEntry('messages.delete'),
	'messages.like': vivaengageSchemaEntry('messages.like'),
	'messages.list': vivaengageSchemaEntry('messages.list'),
	'messages.listAboutTopic': vivaengageSchemaEntry('messages.listAboutTopic'),
	'messages.listFeed': vivaengageSchemaEntry('messages.listFeed'),
	'messages.listFollowing': vivaengageSchemaEntry('messages.listFollowing'),
	'messages.listInGroup': vivaengageSchemaEntry('messages.listInGroup'),
	'messages.listInThread': vivaengageSchemaEntry('messages.listInThread'),
	'messages.listPrivate': vivaengageSchemaEntry('messages.listPrivate'),
	'messages.listReceived': vivaengageSchemaEntry('messages.listReceived'),
	'messages.listSent': vivaengageSchemaEntry('messages.listSent'),
	'messages.listTop': vivaengageSchemaEntry('messages.listTop'),
	'messages.send': vivaengageSchemaEntry('messages.send'),
	'messages.unlike': vivaengageSchemaEntry('messages.unlike'),
	'networks.getCurrent': vivaengageSchemaEntry('networks.getCurrent'),
	'search.query': vivaengageSchemaEntry('search.query'),
	'subscriptions.listForTopic': vivaengageSchemaEntry(
		'subscriptions.listForTopic',
	),
	'threads.get': vivaengageSchemaEntry('threads.get'),
	'topics.get': vivaengageSchemaEntry('topics.get'),
	'users.delete': vivaengageSchemaEntry('users.delete'),
	'users.get': vivaengageSchemaEntry('users.get'),
	'users.getCurrent': vivaengageSchemaEntry('users.getCurrent'),
	'users.list': vivaengageSchemaEntry('users.list'),
	'users.listByEmail': vivaengageSchemaEntry('users.listByEmail'),
	'users.listInGroup': vivaengageSchemaEntry('users.listInGroup'),
	'users.listReactions': vivaengageSchemaEntry('users.listReactions'),
} satisfies RequiredPluginEndpointSchemas<typeof vivaengageEndpointsNested>;

export const vivaengageEndpointMeta = {
	'groups.listForUser': {
		riskLevel: 'read',
		description: 'List communities the user belongs to.',
	},
	'memberships.add': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Add or invite a user to a community.',
	},
	'memberships.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a user from a community.',
	},
	'messages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one message in Viva Engage using the documented API.',
	},
	'messages.like': {
		riskLevel: 'write',
		description: 'Like one message in Viva Engage using the documented API.',
	},
	'messages.list': {
		riskLevel: 'read',
		description: 'List public messages in the current network.',
	},
	'messages.listAboutTopic': {
		riskLevel: 'read',
		description: 'List posts about the requested topic.',
	},
	'messages.listFeed': {
		riskLevel: 'read',
		description: 'List messages in the signed-in user’s feed.',
	},
	'messages.listFollowing': {
		riskLevel: 'read',
		description: 'List posts from the people and topics the user follows.',
	},
	'messages.listInGroup': {
		riskLevel: 'read',
		description: 'List posts in a community.',
	},
	'messages.listInThread': {
		riskLevel: 'read',
		description: 'List messages in a conversation.',
	},
	'messages.listPrivate': {
		riskLevel: 'read',
		description: 'List the signed-in user’s private messages.',
	},
	'messages.listReceived': {
		riskLevel: 'read',
		description: 'List messages received by the signed-in user.',
	},
	'messages.listSent': {
		riskLevel: 'read',
		description: 'List messages sent by the signed-in user.',
	},
	'messages.listTop': {
		riskLevel: 'read',
		description: 'List the network’s top conversations.',
	},
	'messages.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Post a message or reply.',
	},
	'messages.unlike': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a like from one message.',
	},
	'networks.getCurrent': {
		riskLevel: 'read',
		description: 'Get the current Viva Engage network.',
	},
	'search.query': {
		riskLevel: 'read',
		description: 'Search for conversations, people, communities, and topics.',
	},
	'subscriptions.listForTopic': {
		riskLevel: 'read',
		description: 'List subscriptions to a topic.',
	},
	'threads.get': {
		riskLevel: 'read',
		description: 'Get a conversation’s metadata.',
	},
	'topics.get': {
		riskLevel: 'read',
		description: 'Get details for one topic.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Suspend, delete, or anonymize a user.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get a user by ID in Viva Engage using the documented API.',
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description: 'Get the signed-in user’s profile.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users in the Viva Engage network.',
	},
	'users.listByEmail': {
		riskLevel: 'read',
		description: 'Find users by email address.',
	},
	'users.listInGroup': {
		riskLevel: 'read',
		description: 'List users in a community.',
	},
	'users.listReactions': {
		riskLevel: 'read',
		description: 'List users who liked a message.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof vivaengageEndpointsNested
>;
