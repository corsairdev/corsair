// Generated with endpoints/operation-types.ts from Kick's OpenAPI spec:
// one entry per operation in kick-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { kickSchemaEntry } from './openapi-schema';
import { createKickOperation as op } from './operations';

export const kickEndpointsNested = {
	ads: {
		enroll: op('ads.enroll'),
		getBreakStatus: op('ads.getBreakStatus'),
		startBreak: op('ads.startBreak'),
	},
	bans: {
		create: op('bans.create'),
		delete: op('bans.delete'),
	},
	categories: {
		get: op('categories.get'),
		list: op('categories.list'),
	},
	channels: {
		list: op('channels.list'),
		update: op('channels.update'),
	},
	chat: {
		delete: op('chat.delete'),
		send: op('chat.send'),
	},
	kicks: {
		listLeaderboard: op('kicks.listLeaderboard'),
	},
	livestreams: {
		getStats: op('livestreams.getStats'),
		list: op('livestreams.list'),
	},
	rewards: {
		create: op('rewards.create'),
		delete: op('rewards.delete'),
		list: op('rewards.list'),
		redemptions: {
			acceptMany: op('rewards.redemptions.acceptMany'),
			list: op('rewards.redemptions.list'),
			rejectMany: op('rewards.redemptions.rejectMany'),
		},
		update: op('rewards.update'),
	},
	subscriptions: {
		createMany: op('subscriptions.createMany'),
		deleteMany: op('subscriptions.deleteMany'),
		list: op('subscriptions.list'),
	},
	tokens: {
		introspect: op('tokens.introspect'),
	},
	users: {
		list: op('users.list'),
		livestreams: {
			list: op('users.livestreams.list'),
		},
	},
	webhookKeys: {
		get: op('webhookKeys.get'),
	},
} as const;

export const kickEndpointSchemas = {
	'ads.enroll': kickSchemaEntry('ads.enroll'),
	'ads.getBreakStatus': kickSchemaEntry('ads.getBreakStatus'),
	'ads.startBreak': kickSchemaEntry('ads.startBreak'),
	'bans.create': kickSchemaEntry('bans.create'),
	'bans.delete': kickSchemaEntry('bans.delete'),
	'categories.get': kickSchemaEntry('categories.get'),
	'categories.list': kickSchemaEntry('categories.list'),
	'channels.list': kickSchemaEntry('channels.list'),
	'channels.update': kickSchemaEntry('channels.update'),
	'chat.delete': kickSchemaEntry('chat.delete'),
	'chat.send': kickSchemaEntry('chat.send'),
	'kicks.listLeaderboard': kickSchemaEntry('kicks.listLeaderboard'),
	'livestreams.getStats': kickSchemaEntry('livestreams.getStats'),
	'livestreams.list': kickSchemaEntry('livestreams.list'),
	'rewards.create': kickSchemaEntry('rewards.create'),
	'rewards.delete': kickSchemaEntry('rewards.delete'),
	'rewards.list': kickSchemaEntry('rewards.list'),
	'rewards.redemptions.acceptMany': kickSchemaEntry(
		'rewards.redemptions.acceptMany',
	),
	'rewards.redemptions.list': kickSchemaEntry('rewards.redemptions.list'),
	'rewards.redemptions.rejectMany': kickSchemaEntry(
		'rewards.redemptions.rejectMany',
	),
	'rewards.update': kickSchemaEntry('rewards.update'),
	'subscriptions.createMany': kickSchemaEntry('subscriptions.createMany'),
	'subscriptions.deleteMany': kickSchemaEntry('subscriptions.deleteMany'),
	'subscriptions.list': kickSchemaEntry('subscriptions.list'),
	'tokens.introspect': kickSchemaEntry('tokens.introspect'),
	'users.list': kickSchemaEntry('users.list'),
	'users.livestreams.list': kickSchemaEntry('users.livestreams.list'),
	'webhookKeys.get': kickSchemaEntry('webhookKeys.get'),
} satisfies RequiredPluginEndpointSchemas<typeof kickEndpointsNested>;

export const kickEndpointMeta = {
	'ads.enroll': {
		riskLevel: 'destructive',
		description: 'Enroll the broadcaster in Kick ads.',
	},
	'ads.getBreakStatus': {
		riskLevel: 'read',
		description: 'Get Ad Break Status.',
	},
	'ads.startBreak': {
		riskLevel: 'destructive',
		description: 'Start an ad break on the signed-in channel.',
	},
	'bans.create': {
		riskLevel: 'destructive',
		description: 'Post Moderation Bans.',
	},
	'bans.delete': {
		riskLevel: 'destructive',
		description: 'Delete Moderation Bans.',
	},
	'categories.get': {
		riskLevel: 'read',
		description: 'Read a Kick category and its tags by ID.',
	},
	'categories.list': {
		riskLevel: 'read',
		description:
			'Find Kick categories by name, tags or IDs, and follow the returned cursor.',
	},
	'channels.list': {
		riskLevel: 'read',
		description: 'Find Kick channels by slug or broadcaster ID.',
	},
	'channels.update': {
		riskLevel: 'write',
		description: 'Update the signed-in channel metadata.',
	},
	'chat.delete': {
		riskLevel: 'destructive',
		description: 'Delete Chat Message.',
	},
	'chat.send': {
		riskLevel: 'destructive',
		description: 'Send a message to a Kick channel chat.',
	},
	'kicks.listLeaderboard': {
		riskLevel: 'read',
		description: 'Get KICKs Leaderboard.',
	},
	'livestreams.getStats': {
		riskLevel: 'read',
		description: 'Get Livestreams Stats.',
	},
	'livestreams.list': {
		riskLevel: 'read',
		description:
			'List Kick livestreams by category or language, with cursor pagination.',
	},
	'rewards.create': {
		riskLevel: 'write',
		description: 'Create Channel Reward.',
	},
	'rewards.delete': {
		riskLevel: 'destructive',
		description: 'Delete Channel Reward.',
	},
	'rewards.list': {
		riskLevel: 'read',
		description: 'Get Channel Rewards.',
	},
	'rewards.redemptions.acceptMany': {
		riskLevel: 'destructive',
		description: 'Accept Channel Reward Redemptions.',
	},
	'rewards.redemptions.list': {
		riskLevel: 'read',
		description: 'Get Channel Reward Redemptions.',
	},
	'rewards.redemptions.rejectMany': {
		riskLevel: 'destructive',
		description: 'Reject Channel Reward Redemptions.',
	},
	'rewards.update': {
		riskLevel: 'write',
		description: 'Update Channel Reward.',
	},
	'subscriptions.createMany': {
		riskLevel: 'write',
		description: 'Post Events Subscriptions.',
	},
	'subscriptions.deleteMany': {
		riskLevel: 'destructive',
		description: 'Delete the specified event subscriptions.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description: 'Get Events Subscriptions.',
	},
	'tokens.introspect': {
		riskLevel: 'read',
		description: 'Check the active Kick access token and its scopes.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Get Kick users by ID, or the signed-in user when no ID is supplied.',
	},
	'users.livestreams.list': {
		riskLevel: 'read',
		description: 'Get Livestreams for Users.',
	},
	'webhookKeys.get': {
		riskLevel: 'read',
		description: 'Read the current Kick webhook signature public key.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof kickEndpointsNested>;
