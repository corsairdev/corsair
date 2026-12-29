import { logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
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
import type { DiscordEndpointOutputs } from './endpoints/types';
import {
	DiscordEndpointInputSchemas,
	DiscordEndpointOutputSchemas,
} from './endpoints/types';
import { discord, discordEndpointSchemas } from './index';

// The event log is core's; these tests only check what the plugin hands it.
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(async () => null),
}));

// ── Sample responses, shaped like the examples in Discord's API docs ──────────

const user = {
	id: '80351110224678912',
	username: 'Nelly',
	discriminator: '0',
	global_name: null,
	avatar: '8342729096ea3675442027381ff50dfe',
	bot: false,
};

const message = {
	id: '334385199974967042',
	channel_id: '290926798999357250',
	author: { ...user, bot: true },
	content: 'Supa Hot',
	timestamp: '2017-07-11T17:27:07.299000+00:00',
	edited_timestamp: null,
	tts: false,
	mention_everyone: false,
	mentions: [],
	mention_roles: [],
	attachments: [],
	embeds: [],
	pinned: false,
	type: 0,
};

const pollMessage = {
	...message,
	poll: {
		question: { text: 'Lunch?' },
		answers: [
			{
				answer_id: 1,
				poll_media: { text: 'Pizza', emoji: { id: null, name: '🍕' } },
			},
			{ answer_id: 2, poll_media: { text: 'Sushi' } },
		],
		expiry: '2026-12-06T12:00:00.000000+00:00',
		allow_multiselect: false,
		layout_type: 1,
		results: {
			is_finalized: true,
			answer_counts: [{ id: 1, count: 3, me_voted: false }],
		},
	},
};

const thread = {
	id: '41771983423143937',
	guild_id: '41771983423143937',
	parent_id: '41771983423143937',
	owner_id: '41771983423143937',
	name: "don't buy dota-2",
	type: 11,
	last_message_id: '155117677105512449',
	message_count: 1,
	member_count: 5,
	rate_limit_per_user: 2,
	thread_metadata: {
		archived: false,
		auto_archive_duration: 1440,
		archive_timestamp: '2021-04-12T23:40:39.855793+00:00',
		locked: false,
	},
	total_message_sent: 1,
};

const textChannel = {
	id: '41771983423143937',
	guild_id: '41771983423143937',
	name: 'general',
	type: 0,
	position: 6,
	permission_overwrites: [],
	rate_limit_per_user: 2,
	nsfw: true,
	topic: '24/7 chat about how to gank Mike #2',
	last_message_id: '155117677105512449',
	parent_id: '399942396007890945',
	default_auto_archive_duration: 60,
};

const threadMember = {
	id: thread.id,
	user_id: user.id,
	join_timestamp: '2021-04-12T23:40:39.855793+00:00',
	flags: 0,
};

const guildMember = {
	user,
	nick: 'NOT API SUPPORT',
	avatar: null,
	roles: [],
	joined_at: '2015-04-26T06:26:56.936000+00:00',
	deaf: false,
	mute: false,
	flags: 0,
	communication_disabled_until: '2026-12-06T00:00:00.000000+00:00',
};

const role = {
	id: '41771983423143936',
	name: 'WE DEM BOYZZ!!!!!!',
	color: 3447003,
	colors: {
		primary_color: 3447003,
		secondary_color: null,
		tertiary_color: null,
	},
	hoist: true,
	icon: 'cf3ced8600b777c9486c',
	unicode_emoji: null,
	position: 1,
	permissions: '66321471',
	managed: false,
	mentionable: false,
	flags: 0,
};

const scheduledEvent = {
	id: '1',
	guild_id: '2',
	channel_id: null,
	creator_id: user.id,
	name: 'Launch party',
	description: 'Come hang out',
	scheduled_start_time: '2026-12-10T18:00:00+00:00',
	scheduled_end_time: '2026-12-10T20:00:00+00:00',
	privacy_level: 2,
	status: 1,
	entity_type: 3,
	entity_id: null,
	entity_metadata: { location: 'corsair.dev/live' },
	creator: user,
	user_count: 4,
	image: null,
	recurrence_rule: null,
};

const invite = {
	type: 0,
	code: '0vCdhLbwjZZTWZLD',
	guild: { id: '165176875973476352', name: 'CS:GO Fraggers Only' },
	channel: { id: '165176875973476352', name: 'illuminati', type: 0 },
	inviter: user,
	expires_at: '2026-12-06T00:00:00+00:00',
	uses: 0,
	max_uses: 0,
	max_age: 86400,
	temporary: false,
	created_at: '2026-12-05T00:00:00+00:00',
};

const emoji = {
	id: '41771983429993937',
	name: 'LUL',
	roles: ['41771983429993000', '41771983429993111'],
	user,
	require_colons: true,
	managed: false,
	animated: false,
};

const sticker = {
	id: '749054660769218631',
	name: 'Wave',
	tags: 'wumpus, hello, sup, hi, oi, heyo, heya, yo, wave',
	type: 2,
	format_type: 3,
	description: 'Wumpus waves hello',
	available: true,
	guild_id: '123',
};

const auditLog = {
	application_commands: [],
	audit_log_entries: [
		{
			id: '1',
			target_id: '2',
			user_id: user.id,
			action_type: 22,
			reason: 'spam',
			changes: [{ key: 'nick', old_value: 'a', new_value: 'b' }],
		},
	],
	auto_moderation_rules: [],
	guild_scheduled_events: [scheduledEvent],
	integrations: [],
	threads: [thread],
	users: [user],
	webhooks: [],
};

const searchResult = {
	doing_deep_historical_index: false,
	total_results: 1,
	messages: [[message]],
	threads: [],
	members: [],
};

// ── Harness ────────────────────────────────────────────────────────────────────

type Call = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: unknown;
};

const ctxFor = (key: string) =>
	({
		key,
		db: {},
		$getAccountId: async () => 'test-account',
		database: undefined,
	}) as never;

type Case = {
	op: string;
	// Endpoints are typed per operation; the table calls them generically.
	run: (ctx: never, input: never) => Promise<unknown>;
	input: Record<string, unknown>;
	method: string;
	path: string;
	query?: Record<string, string | number | boolean>;
	body?: unknown;
	response?: unknown;
	expected?: unknown;
	/** An interaction's own route: its token authorizes it, no bot token goes. */
	noBotToken?: true;
};

// An interaction token, as Discord hands them out (URL-safe base64, long).
const INTERACTION_TOKEN = `aW50ZXJhY3Rpb246MTU3ODUxNDU4MTkwMTI4MzQwODp${'Zm9v'.repeat(20)}`;
const APP_ID = '1578514581901283408';

const inAnHour = new Date(Date.now() + 60 * 60 * 1000).toISOString();

const guild = {
	id: '197038439483310086',
	name: 'Discord Testers',
	icon: 'f64c482b807da4f539cff778d174971c',
	splash: null,
	owner_id: '73193882359173120',
	afk_timeout: 300,
	verification_level: 1,
	default_message_notifications: 1,
	explicit_content_filter: 2,
	roles: [role],
	features: ['COMMUNITY'],
	mfa_level: 1,
	description: 'The official place to report Discord Bugs!',
	premium_tier: 3,
	premium_subscription_count: 33,
	preferred_locale: 'en-US',
	approximate_member_count: 60000,
};

const partialGuild = {
	id: '80351110224678912',
	name: '1337 Krew',
	icon: '8342729096ea3675442027381ff50dfe',
	owner: true,
	permissions: '36953089',
	features: ['COMMUNITY', 'NEWS'],
};

// Operations the plugin had before this change; the send, reply and edit
// bodies are covered in message-components.test.ts and below.
const existingCases: Case[] = [
	{
		op: 'messages.get',
		run: Messages.get as Case['run'],
		input: { channel_id: '10', message_id: '20' },
		method: 'GET',
		path: 'channels/10/messages/20',
		response: message,
	},
	{
		op: 'messages.list',
		run: Messages.list as Case['run'],
		input: { channel_id: '10', before: '20', limit: 50 },
		method: 'GET',
		path: 'channels/10/messages',
		query: { before: '20', limit: 50 },
		response: [message],
	},
	{
		op: 'messages.delete',
		run: Messages.del as Case['run'],
		input: { channel_id: '10', message_id: '20' },
		method: 'DELETE',
		path: 'channels/10/messages/20',
		expected: { success: true },
	},
	{
		op: 'threads.create',
		run: Threads.create as Case['run'],
		input: { channel_id: '10', name: 'standup', type: 11 },
		method: 'POST',
		path: 'channels/10/threads',
		body: { name: 'standup', type: 11 },
		response: thread,
	},
	{
		op: 'threads.createFromMessage',
		run: Threads.createFromMessage as Case['run'],
		input: { channel_id: '10', message_id: '20', name: 'follow-up' },
		method: 'POST',
		path: 'channels/10/messages/20/threads',
		body: { name: 'follow-up' },
		response: thread,
	},
	{
		op: 'reactions.remove',
		run: Reactions.remove as Case['run'],
		input: { channel_id: '10', message_id: '20', emoji: 'blob:123' },
		method: 'DELETE',
		path: 'channels/10/messages/20/reactions/blob%3A123/@me',
		expected: { success: true },
	},
	{
		op: 'reactions.list',
		run: Reactions.list as Case['run'],
		input: { channel_id: '10', message_id: '20', emoji: '👍', limit: 10 },
		method: 'GET',
		path: `channels/10/messages/20/reactions/${encodeURIComponent('👍')}`,
		query: { limit: 10 },
		response: [user],
	},
	{
		op: 'guilds.list',
		run: Guilds.list as Case['run'],
		input: { limit: 100, with_counts: true },
		method: 'GET',
		path: 'users/@me/guilds',
		query: { limit: 100, with_counts: true },
		response: [partialGuild],
	},
	{
		op: 'guilds.get',
		run: Guilds.get as Case['run'],
		input: { guild_id: '9', with_counts: true },
		method: 'GET',
		path: 'guilds/9',
		query: { with_counts: true },
		response: guild,
	},
	{
		op: 'channels.list',
		run: Channels.list as Case['run'],
		input: { guild_id: '9' },
		method: 'GET',
		path: 'guilds/9/channels',
		response: [textChannel],
	},
	{
		op: 'members.list',
		run: Members.list as Case['run'],
		input: { guild_id: '9', limit: 1000, after: '0' },
		method: 'GET',
		path: 'guilds/9/members',
		query: { limit: 1000, after: '0' },
		response: [guildMember],
	},
	{
		op: 'members.get',
		run: Members.get as Case['run'],
		input: { guild_id: '9', user_id: '5' },
		method: 'GET',
		path: 'guilds/9/members/5',
		response: guildMember,
	},
];

const cases: Case[] = [
	{
		op: 'messages.bulkDelete',
		run: Messages.bulkDelete as Case['run'],
		input: { channel_id: '10', messages: ['1', '2'] },
		method: 'POST',
		path: 'channels/10/messages/bulk-delete',
		body: { messages: ['1', '2'] },
		expected: { success: true },
	},
	{
		op: 'messages.crosspost',
		run: Messages.crosspost as Case['run'],
		input: { channel_id: '10', message_id: '20' },
		method: 'POST',
		path: 'channels/10/messages/20/crosspost',
		response: message,
	},
	{
		op: 'messages.search',
		run: Messages.search as Case['run'],
		input: { guild_id: '9', content: 'deploy', limit: 10, pinned: true },
		method: 'GET',
		path: 'guilds/9/messages/search',
		query: { content: 'deploy', limit: 10, pinned: true },
		response: searchResult,
	},
	{
		op: 'messages.listPins',
		run: Messages.listPins as Case['run'],
		input: { channel_id: '10', limit: 50, before: '2026-12-01T00:00:00Z' },
		method: 'GET',
		path: 'channels/10/messages/pins',
		query: { limit: 50, before: '2026-12-01T00:00:00Z' },
		response: {
			items: [{ pinned_at: '2026-12-02T00:00:00+00:00', message }],
			has_more: false,
		},
	},
	{
		op: 'messages.pin',
		run: Messages.pin as Case['run'],
		input: { channel_id: '10', message_id: '20' },
		method: 'PUT',
		path: 'channels/10/messages/pins/20',
		expected: { success: true },
	},
	{
		op: 'messages.unpin',
		run: Messages.unpin as Case['run'],
		input: { channel_id: '10', message_id: '20' },
		method: 'DELETE',
		path: 'channels/10/messages/pins/20',
		expected: { success: true },
	},
	{
		op: 'polls.send',
		run: Polls.send as Case['run'],
		input: {
			channel_id: '10',
			poll: {
				question: { text: 'Lunch?' },
				answers: [
					{ poll_media: { text: 'Pizza', emoji: { name: '🍕' } } },
					{ poll_media: { text: 'Sushi' } },
				],
				duration: 4,
			},
		},
		method: 'POST',
		path: 'channels/10/messages',
		body: {
			poll: {
				question: { text: 'Lunch?' },
				answers: [
					{ poll_media: { text: 'Pizza', emoji: { name: '🍕' } } },
					{ poll_media: { text: 'Sushi' } },
				],
				duration: 4,
			},
			allowed_mentions: { parse: [] },
		},
		response: pollMessage,
	},
	{
		op: 'polls.end',
		run: Polls.end as Case['run'],
		input: { channel_id: '10', message_id: '20' },
		method: 'POST',
		path: 'channels/10/polls/20/expire',
		response: pollMessage,
	},
	{
		op: 'polls.listVoters',
		run: Polls.listVoters as Case['run'],
		input: { channel_id: '10', message_id: '20', answer_id: 1, limit: 25 },
		method: 'GET',
		path: 'channels/10/polls/20/answers/1',
		query: { limit: 25 },
		response: { users: [user] },
	},
	{
		op: 'channels.get',
		run: Channels.get as Case['run'],
		input: { channel_id: '10' },
		method: 'GET',
		path: 'channels/10',
		response: { ...thread, member: threadMember },
	},
	{
		op: 'channels.create',
		run: Channels.create as Case['run'],
		input: { guild_id: '9', name: 'ideas', type: 15, topic: 'Post ideas' },
		method: 'POST',
		path: 'guilds/9/channels',
		body: { name: 'ideas', type: 15, topic: 'Post ideas' },
		response: {
			...textChannel,
			type: 15,
			available_tags: [
				{
					id: '1',
					name: 'bug',
					moderated: false,
					emoji_id: null,
					emoji_name: '🐛',
				},
			],
		},
	},
	{
		op: 'channels.modify',
		run: Channels.modify as Case['run'],
		input: { channel_id: '10', topic: null, rate_limit_per_user: 30 },
		method: 'PATCH',
		path: 'channels/10',
		body: { topic: null, rate_limit_per_user: 30 },
		response: textChannel,
	},
	{
		op: 'channels.delete',
		run: Channels.del as Case['run'],
		input: { channel_id: '10' },
		method: 'DELETE',
		path: 'channels/10',
		response: textChannel,
	},
	{
		op: 'threads.createForumPost',
		run: Threads.createForumPost as Case['run'],
		input: {
			channel_id: '15',
			name: 'Bug: login loops',
			message: { content: 'Steps to reproduce...' },
			applied_tags: ['1'],
		},
		method: 'POST',
		path: 'channels/15/threads',
		body: {
			name: 'Bug: login loops',
			applied_tags: ['1'],
			message: {
				content: 'Steps to reproduce...',
				allowed_mentions: { parse: [] },
			},
		},
		response: { ...thread, message },
	},
	{
		op: 'threads.join',
		run: Threads.join as Case['run'],
		input: { channel_id: '11' },
		method: 'PUT',
		path: 'channels/11/thread-members/@me',
		expected: { success: true },
	},
	{
		op: 'threads.leave',
		run: Threads.leave as Case['run'],
		input: { channel_id: '11' },
		method: 'DELETE',
		path: 'channels/11/thread-members/@me',
		expected: { success: true },
	},
	{
		op: 'threads.addMember',
		run: Threads.addMember as Case['run'],
		input: { channel_id: '11', user_id: '5' },
		method: 'PUT',
		path: 'channels/11/thread-members/5',
		expected: { success: true },
	},
	{
		op: 'threads.removeMember',
		run: Threads.removeMember as Case['run'],
		input: { channel_id: '11', user_id: '5' },
		method: 'DELETE',
		path: 'channels/11/thread-members/5',
		expected: { success: true },
	},
	{
		op: 'threads.listMembers',
		run: Threads.listMembers as Case['run'],
		input: { channel_id: '11', with_member: true, after: '4', limit: 50 },
		method: 'GET',
		path: 'channels/11/thread-members',
		query: { with_member: true, after: '4', limit: 50 },
		response: [{ ...threadMember, member: guildMember }],
	},
	{
		op: 'threads.modify',
		run: Threads.modify as Case['run'],
		input: { channel_id: '11', archived: true, locked: true },
		method: 'PATCH',
		path: 'channels/11',
		body: { archived: true, locked: true },
		response: thread,
	},
	{
		op: 'threads.listActive',
		run: Threads.listActive as Case['run'],
		input: { guild_id: '9' },
		method: 'GET',
		path: 'guilds/9/threads/active',
		response: { threads: [thread], members: [threadMember] },
	},
	{
		op: 'threads.listPublicArchived',
		run: Threads.listPublicArchived as Case['run'],
		input: { channel_id: '10', before: '2026-12-01T00:00:00Z', limit: 2 },
		method: 'GET',
		path: 'channels/10/threads/archived/public',
		query: { before: '2026-12-01T00:00:00Z', limit: 2 },
		response: { threads: [thread], members: [], has_more: true },
	},
	{
		op: 'threads.listPrivateArchived',
		run: Threads.listPrivateArchived as Case['run'],
		input: { channel_id: '10' },
		method: 'GET',
		path: 'channels/10/threads/archived/private',
		response: { threads: [], members: [], has_more: false },
	},
	{
		op: 'members.search',
		run: Members.search as Case['run'],
		input: { guild_id: '9', query: 'nel', limit: 5 },
		method: 'GET',
		path: 'guilds/9/members/search',
		query: { query: 'nel', limit: 5 },
		response: [guildMember],
	},
	{
		op: 'members.addRole',
		run: Members.addRole as Case['run'],
		input: { guild_id: '9', user_id: '5', role_id: '7' },
		method: 'PUT',
		path: 'guilds/9/members/5/roles/7',
		expected: { success: true },
	},
	{
		op: 'members.removeRole',
		run: Members.removeRole as Case['run'],
		input: { guild_id: '9', user_id: '5', role_id: '7' },
		method: 'DELETE',
		path: 'guilds/9/members/5/roles/7',
		expected: { success: true },
	},
	{
		op: 'members.timeout',
		run: Members.timeout as Case['run'],
		input: {
			guild_id: '9',
			user_id: '5',
			communication_disabled_until: inAnHour,
		},
		method: 'PATCH',
		path: 'guilds/9/members/5',
		body: { communication_disabled_until: inAnHour },
		response: guildMember,
	},
	{
		op: 'members.kick',
		run: Members.kick as Case['run'],
		input: { guild_id: '9', user_id: '5' },
		method: 'DELETE',
		path: 'guilds/9/members/5',
		expected: { success: true },
	},
	{
		op: 'members.ban',
		run: Members.ban as Case['run'],
		input: { guild_id: '9', user_id: '5', delete_message_seconds: 3600 },
		method: 'PUT',
		path: 'guilds/9/bans/5',
		body: { delete_message_seconds: 3600 },
		expected: { success: true },
	},
	{
		op: 'roles.list',
		run: Roles.list as Case['run'],
		input: { guild_id: '9' },
		method: 'GET',
		path: 'guilds/9/roles',
		response: [role],
	},
	{
		op: 'roles.create',
		run: Roles.create as Case['run'],
		input: { guild_id: '9', name: 'Helpers', mentionable: true },
		method: 'POST',
		path: 'guilds/9/roles',
		body: { name: 'Helpers', mentionable: true },
		response: role,
	},
	{
		op: 'roles.modify',
		run: Roles.modify as Case['run'],
		input: {
			guild_id: '9',
			role_id: '7',
			colors: { primary_color: 16711680 },
		},
		method: 'PATCH',
		path: 'guilds/9/roles/7',
		body: { colors: { primary_color: 16711680 } },
		response: role,
	},
	{
		op: 'scheduledEvents.list',
		run: ScheduledEvents.list as Case['run'],
		input: { guild_id: '9', with_user_count: true },
		method: 'GET',
		path: 'guilds/9/scheduled-events',
		query: { with_user_count: true },
		response: [scheduledEvent],
	},
	{
		op: 'scheduledEvents.get',
		run: ScheduledEvents.get as Case['run'],
		input: { guild_id: '9', event_id: '1' },
		method: 'GET',
		path: 'guilds/9/scheduled-events/1',
		response: scheduledEvent,
	},
	{
		op: 'scheduledEvents.create',
		run: ScheduledEvents.create as Case['run'],
		input: {
			guild_id: '9',
			name: 'Launch party',
			entity_type: 3,
			scheduled_start_time: '2026-12-10T18:00:00Z',
			scheduled_end_time: '2026-12-10T20:00:00Z',
			entity_metadata: { location: 'corsair.dev/live' },
		},
		method: 'POST',
		path: 'guilds/9/scheduled-events',
		body: {
			name: 'Launch party',
			entity_type: 3,
			scheduled_start_time: '2026-12-10T18:00:00Z',
			scheduled_end_time: '2026-12-10T20:00:00Z',
			entity_metadata: { location: 'corsair.dev/live' },
			privacy_level: 2,
		},
		response: scheduledEvent,
	},
	{
		op: 'scheduledEvents.modify',
		run: ScheduledEvents.modify as Case['run'],
		input: { guild_id: '9', event_id: '1', status: 2 },
		method: 'PATCH',
		path: 'guilds/9/scheduled-events/1',
		body: { status: 2 },
		response: { ...scheduledEvent, status: 2 },
	},
	{
		op: 'scheduledEvents.delete',
		run: ScheduledEvents.del as Case['run'],
		input: { guild_id: '9', event_id: '1' },
		method: 'DELETE',
		path: 'guilds/9/scheduled-events/1',
		expected: { success: true },
	},
	{
		op: 'scheduledEvents.end',
		run: ScheduledEvents.end as Case['run'],
		input: { guild_id: '9', event_id: '1' },
		method: 'PATCH',
		path: 'guilds/9/scheduled-events/1',
		body: { status: 3 },
		response: { ...scheduledEvent, status: 3 },
	},
	{
		op: 'scheduledEvents.cancel',
		run: ScheduledEvents.cancel as Case['run'],
		input: { guild_id: '9', event_id: '1' },
		method: 'PATCH',
		path: 'guilds/9/scheduled-events/1',
		body: { status: 4 },
		response: { ...scheduledEvent, status: 4 },
	},
	{
		op: 'invites.create',
		run: Invites.create as Case['run'],
		input: { channel_id: '10' },
		method: 'POST',
		path: 'channels/10/invites',
		body: {},
		response: invite,
	},
	{
		op: 'invites.list',
		run: Invites.list as Case['run'],
		input: { guild_id: '9' },
		method: 'GET',
		path: 'guilds/9/invites',
		response: [invite],
	},
	{
		op: 'emojis.list',
		run: GuildAssets.listEmojis as Case['run'],
		input: { guild_id: '9' },
		method: 'GET',
		path: 'guilds/9/emojis',
		response: [emoji],
	},
	{
		op: 'stickers.list',
		run: GuildAssets.listStickers as Case['run'],
		input: { guild_id: '9' },
		method: 'GET',
		path: 'guilds/9/stickers',
		response: [sticker],
	},
	{
		op: 'auditLog.list',
		run: GuildAssets.listAuditLog as Case['run'],
		input: { guild_id: '9', action_type: 22, limit: 10 },
		method: 'GET',
		path: 'guilds/9/audit-logs',
		query: { action_type: 22, limit: 10 },
		response: auditLog,
	},
	{
		op: 'reactions.add',
		run: Reactions.add as Case['run'],
		input: { channel_id: '10', message_id: '20', emoji: '👍' },
		method: 'PUT',
		path: `channels/10/messages/20/reactions/${encodeURIComponent('👍')}/@me`,
		expected: { success: true },
	},
	{
		op: 'interactions.editOriginal',
		run: Interactions.editOriginal as Case['run'],
		input: {
			application_id: APP_ID,
			token: INTERACTION_TOKEN,
			content: 'Done',
		},
		method: 'PATCH',
		path: `webhooks/${APP_ID}/${INTERACTION_TOKEN}/messages/@original`,
		body: { content: 'Done', allowed_mentions: { parse: [] } },
		response: message,
		noBotToken: true,
	},
	{
		op: 'interactions.followUp',
		run: Interactions.followUp as Case['run'],
		input: {
			application_id: APP_ID,
			token: INTERACTION_TOKEN,
			content: 'Only you can see this',
			flags: 64,
		},
		method: 'POST',
		path: `webhooks/${APP_ID}/${INTERACTION_TOKEN}`,
		body: {
			content: 'Only you can see this',
			flags: 64,
			allowed_mentions: { parse: [] },
		},
		response: message,
		noBotToken: true,
	},
];

describe('Discord operations', () => {
	const originalFetch = globalThis.fetch;
	let calls: Call[] = [];
	let reply: () => Response;

	beforeEach(() => {
		calls = [];
		globalThis.fetch = (async (url: string | URL, init?: RequestInit) => {
			const headers: Record<string, string> = {};
			new Headers(init?.headers).forEach((value, name) => {
				headers[name.toLowerCase()] = value;
			});
			calls.push({
				url: String(url),
				method: init?.method ?? 'GET',
				headers,
				body:
					typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
			});
			return reply();
		}) as typeof fetch;
	});

	afterEach(() => {
		globalThis.fetch = originalFetch;
	});

	const outputSchemaFor = (op: string) =>
		discordEndpointSchemas[op as keyof typeof discordEndpointSchemas];

	it('every case has an operation in the plugin, and every new operation has a case', () => {
		for (const c of cases) {
			expect(outputSchemaFor(c.op)).toBeDefined();
		}
	});

	it('covers every operation of the plugin', () => {
		const covered = new Set(
			[...cases, ...existingCases]
				.map((c) => c.op)
				.concat(['messages.send', 'messages.reply', 'messages.edit']),
		);
		expect([...covered].sort()).toEqual(
			Object.keys(discordEndpointSchemas).sort(),
		);
	});

	describe.each([...cases, ...existingCases])('$op', (c) => {
		it('input matches its schema', () => {
			expect(() => outputSchemaFor(c.op).input.parse(c.input)).not.toThrow();
		});

		it('with a bot token: calls Discord with the right method, URL and body', async () => {
			reply = () =>
				c.response === undefined
					? new Response(null, { status: 204 })
					: new Response(JSON.stringify(c.response), {
							status: 200,
							headers: { 'Content-Type': 'application/json' },
						});
			const result = await c.run(ctxFor('bot-token'), c.input as never);
			expect(calls).toHaveLength(1);
			const call = calls[0] as Call;
			expect(call.method).toBe(c.method);
			const url = new URL(call.url);
			expect(url.origin + url.pathname).toBe(
				`https://discord.com/api/v10/${c.path}`,
			);
			const query = Object.fromEntries(url.searchParams.entries());
			expect(query).toEqual(
				Object.fromEntries(
					Object.entries(c.query ?? {}).map(([k, v]) => [k, String(v)]),
				),
			);
			expect(call.headers.authorization).toBe(
				c.noBotToken ? undefined : 'Bot bot-token',
			);
			if (c.body !== undefined) expect(call.body).toEqual(c.body);
			if (c.method === 'GET' || c.method === 'DELETE') {
				expect(call.body).toBeUndefined();
			}
			const parsed = outputSchemaFor(c.op).output.parse(result);
			if (c.expected !== undefined) expect(parsed).toEqual(c.expected);
		});

		it('managed: sends the same call to Hub as { tenantId, method, path, query, body }', async () => {
			reply = () =>
				new Response(
					JSON.stringify({
						status: c.response === undefined ? 204 : 200,
						body: c.response ?? null,
					}),
					{ status: 200, headers: { 'Content-Type': 'application/json' } },
				);
			const key = packDiscordManagedCredentials({
				hub: { apiUrl: 'https://hub.example.test', projectApiKey: 'ck_test' },
				tenantId: 't1',
			});
			const result = await c.run(ctxFor(key), c.input as never);
			const call = calls[0] as Call;
			expect(call.url).toBe('https://hub.example.test/managed/discord/request');
			expect(call.headers.authorization).toBe('Bearer ck_test');
			expect(call.body).toEqual({
				tenantId: 't1',
				method: c.method,
				path: c.path,
				...(c.query ? { query: c.query } : {}),
				...(c.body !== undefined ? { body: c.body } : {}),
			});
			outputSchemaFor(c.op).output.parse(result);
		});
	});
});

describe('interaction answers keep the token out of errors and events', () => {
	const originalFetch = globalThis.fetch;
	afterEach(() => {
		globalThis.fetch = originalFetch;
		jest.mocked(logEventFromContext).mockClear();
	});

	it.each([
		['with a bot token', 'bot-token'],
		[
			'managed',
			packDiscordManagedCredentials({
				hub: { apiUrl: 'https://hub.example.test', projectApiKey: 'ck_test' },
				tenantId: 't1',
			}),
		],
	])(
		'%s: a refusal names the route with {token}, keeping status',
		async (_mode, key) => {
			const managed = key.startsWith('{');
			globalThis.fetch = (async () =>
				managed
					? new Response(
							JSON.stringify({
								status: 404,
								body: { message: 'Unknown Webhook', code: 10015 },
							}),
							{ status: 200, headers: { 'Content-Type': 'application/json' } },
						)
					: new Response(
							JSON.stringify({ message: 'Unknown Webhook', code: 10015 }),
							{
								status: 404,
								headers: { 'Content-Type': 'application/json' },
							},
						)) as typeof fetch;
			const error = await Interactions.editOriginal(ctxFor(key), {
				application_id: APP_ID,
				token: INTERACTION_TOKEN,
				content: 'late',
			}).catch((e: unknown) => e);
			expect(error).toBeInstanceOf(ApiError);
			expect((error as ApiError).status).toBe(404);
			expect((error as ApiError).url).toContain(
				`webhooks/${APP_ID}/{token}/messages/@original`,
			);
			expect(JSON.stringify(error)).not.toContain(INTERACTION_TOKEN);
			expect(String((error as Error).message)).not.toContain(INTERACTION_TOKEN);
		},
	);

	it('logs the message id, never the token', async () => {
		globalThis.fetch = (async () =>
			new Response(JSON.stringify(message), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			})) as typeof fetch;
		await Interactions.followUp(ctxFor('bot-token'), {
			application_id: APP_ID,
			token: INTERACTION_TOKEN,
			content: 'x',
		});
		expect(
			JSON.stringify(jest.mocked(logEventFromContext).mock.calls),
		).not.toContain(INTERACTION_TOKEN);
		expect(jest.mocked(logEventFromContext)).toHaveBeenCalledWith(
			expect.anything(),
			'discord.interactions.followUp',
			{ application_id: APP_ID, message_id: message.id },
			'completed',
		);
	});
});

describe('message safety defaults', () => {
	const originalFetch = globalThis.fetch;
	let bodies: Array<Record<string, unknown>> = [];

	beforeEach(() => {
		bodies = [];
		globalThis.fetch = (async (_url: string | URL, init?: RequestInit) => {
			bodies.push(typeof init?.body === 'string' ? JSON.parse(init.body) : {});
			return new Response(JSON.stringify(message), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			});
		}) as typeof fetch;
	});

	afterEach(() => {
		globalThis.fetch = originalFetch;
	});

	it('send pings nobody unless allowed_mentions is passed', async () => {
		await Messages.send(ctxFor('t'), {
			channel_id: '1',
			content: '@everyone <@123> look',
		});
		expect(bodies[0]?.allowed_mentions).toEqual({ parse: [] });
	});

	it('send keeps allowed_mentions the caller passed', async () => {
		await Messages.send(ctxFor('t'), {
			channel_id: '1',
			content: '<@123> look',
			allowed_mentions: { users: ['123'] },
		});
		expect(bodies[0]?.allowed_mentions).toEqual({ users: ['123'] });
	});

	it('reply pings only the author replied to by default', async () => {
		await Messages.reply(ctxFor('t'), {
			channel_id: '1',
			message_id: '2',
			content: 'thanks @everyone',
		});
		expect(bodies[0]?.allowed_mentions).toEqual({
			parse: [],
			replied_user: true,
		});
	});

	it('edit sends the safe default too (Discord re-parses mentions on edit)', async () => {
		await Messages.edit(ctxFor('t'), {
			channel_id: '1',
			message_id: '2',
			content: '@here updated',
		});
		expect(bodies[0]?.allowed_mentions).toEqual({ parse: [] });
	});

	it('refuses text over 2000 characters before calling Discord', async () => {
		const long = 'x'.repeat(2001);
		await expect(
			Messages.send(ctxFor('t'), { channel_id: '1', content: long }),
		).rejects.toMatchObject({ code: 'content_too_long' });
		await expect(
			Threads.createForumPost(ctxFor('t'), {
				channel_id: '1',
				name: 'post',
				message: { content: long },
			}),
		).rejects.toMatchObject({ code: 'content_too_long' });
		expect(bodies).toHaveLength(0);
		expect(
			DiscordEndpointInputSchemas.messagesSend.safeParse({
				channel_id: '1',
				content: long,
			}).success,
		).toBe(false);
		expect(
			DiscordEndpointInputSchemas.messagesSend.safeParse({
				channel_id: '1',
				content: 'x'.repeat(2000),
			}).success,
		).toBe(true);
	});

	it('send logs ids, not the message text', async () => {
		const log = jest.mocked(logEventFromContext);
		log.mockClear();
		await Messages.send(ctxFor('t'), {
			channel_id: '1',
			content: 'secret plans',
		});
		expect(log).toHaveBeenCalledWith(
			expect.anything(),
			'discord.messages.send',
			{ channel_id: '1', message_id: message.id },
			'completed',
		);
		expect(JSON.stringify(log.mock.calls)).not.toContain('secret plans');
	});
});

describe('risk levels', () => {
	const meta = discord().endpointMeta as Record<
		string,
		{ riskLevel: string; irreversible?: boolean }
	>;

	it('sending a message, reply, poll or forum post is destructive but not irreversible', () => {
		for (const op of [
			'messages.send',
			'messages.reply',
			'polls.send',
			'threads.createForumPost',
		]) {
			expect(meta[op]).toMatchObject({ riskLevel: 'destructive' });
			expect(meta[op]?.irreversible).toBeUndefined();
		}
		expect(meta['messages.edit']?.riskLevel).toBe('write');
	});

	it('ending or cancelling an event is destructive and irreversible; ordinary edits are write', () => {
		for (const op of ['scheduledEvents.end', 'scheduledEvents.cancel']) {
			expect(meta[op]).toMatchObject({
				riskLevel: 'destructive',
				irreversible: true,
			});
		}
		expect(meta['scheduledEvents.modify']?.riskLevel).toBe('write');
	});
});

describe('scheduledEvents.modify', () => {
	const originalFetch = globalThis.fetch;
	let fetched = 0;
	beforeEach(() => {
		fetched = 0;
		globalThis.fetch = (async () => {
			fetched++;
			return new Response(JSON.stringify(scheduledEvent), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			});
		}) as typeof fetch;
	});
	afterEach(() => {
		globalThis.fetch = originalFetch;
	});

	it('refuses status 3 and 4 and points at scheduledEvents.end / cancel', async () => {
		for (const status of [3, 4]) {
			const error = await ScheduledEvents.modify(ctxFor('t'), {
				guild_id: '9',
				event_id: '1',
				status,
			} as never).catch((e: unknown) => e);
			expect(error).toMatchObject({ code: 'status_needs_own_operation' });
			expect((error as Error).message).toContain('scheduledEvents.end');
		}
		expect(fetched).toBe(0);
		expect(
			DiscordEndpointInputSchemas.scheduledEventsModify.safeParse({
				guild_id: '9',
				event_id: '1',
				status: 3,
			}).success,
		).toBe(false);
	});

	it('allows turning an event external with channel_id: null', () => {
		expect(
			DiscordEndpointInputSchemas.scheduledEventsModify.safeParse({
				guild_id: '9',
				event_id: '1',
				entity_type: 3,
				channel_id: null,
				entity_metadata: { location: 'corsair.dev/live' },
				scheduled_end_time: '2026-12-10T20:00:00Z',
			}).success,
		).toBe(true);
	});
});

describe('channels.modify forum tags', () => {
	const originalFetch = globalThis.fetch;
	let sent: Record<string, unknown> | undefined;
	beforeEach(() => {
		globalThis.fetch = (async (_url: string | URL, init?: RequestInit) => {
			sent = typeof init?.body === 'string' ? JSON.parse(init.body) : undefined;
			return new Response(JSON.stringify(textChannel), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			});
		}) as typeof fetch;
	});
	afterEach(() => {
		globalThis.fetch = originalFetch;
	});

	it('keeps tag ids, so renaming a tag updates it instead of replacing it', async () => {
		const input = {
			channel_id: '15',
			available_tags: [
				{ id: '111', name: 'bug (renamed)', moderated: false },
				{ name: 'new tag' },
			],
		};
		expect(
			DiscordEndpointInputSchemas.channelsModify.parse(input)
				.available_tags?.[0],
		).toMatchObject({ id: '111' });
		await Channels.modify(ctxFor('t'), input);
		expect(sent?.available_tags).toEqual(input.available_tags);
	});

	it('create still takes tags without ids', () => {
		const parsed = DiscordEndpointInputSchemas.channelsCreate.parse({
			guild_id: '9',
			name: 'ideas',
			type: 15,
			available_tags: [{ id: '111', name: 'bug' }],
		});
		expect(parsed.available_tags?.[0]).toEqual({ name: 'bug' });
	});
});

describe('messages.bulkDelete local cleanup', () => {
	const originalFetch = globalThis.fetch;
	afterEach(() => {
		globalThis.fetch = originalFetch;
	});

	it('removes every other local row when one fails, and still returns success', async () => {
		globalThis.fetch = (async () =>
			new Response(null, { status: 204 })) as typeof fetch;
		const deleted: string[] = [];
		const ctx = {
			key: 't',
			db: {
				messages: {
					deleteByEntityId: async (id: string) => {
						if (id === '2') throw new Error('row locked');
						deleted.push(id);
					},
				},
			},
			$getAccountId: async () => 'acct',
			database: undefined,
		} as never;
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		const result = await Messages.bulkDelete(ctx, {
			channel_id: '10',
			messages: ['1', '2', '3'],
		});
		expect(result).toEqual({ success: true });
		expect(deleted).toEqual(['1', '3']);
		warn.mockRestore();
	});
});

describe('input checks', () => {
	const originalFetch = globalThis.fetch;
	let fetched = 0;
	beforeEach(() => {
		fetched = 0;
		globalThis.fetch = (async () => {
			fetched++;
			return new Response(JSON.stringify(guildMember), {
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			});
		}) as typeof fetch;
	});
	afterEach(() => {
		globalThis.fetch = originalFetch;
	});

	it('timeout refuses an end more than 28 days ahead or an unreadable time', async () => {
		const far = new Date(Date.now() + 29 * 24 * 60 * 60 * 1000).toISOString();
		await expect(
			Members.timeout(ctxFor('t'), {
				guild_id: '9',
				user_id: '5',
				communication_disabled_until: far,
			}),
		).rejects.toMatchObject({ code: 'invalid_timeout' });
		await expect(
			Members.timeout(ctxFor('t'), {
				guild_id: '9',
				user_id: '5',
				communication_disabled_until: 'tomorrow',
			}),
		).rejects.toMatchObject({ code: 'invalid_timeout' });
		expect(fetched).toBe(0);
	});

	it('timeout with null lifts it', async () => {
		const result = await Members.timeout(ctxFor('t'), {
			guild_id: '9',
			user_id: '5',
			communication_disabled_until: null,
		});
		expect(fetched).toBe(1);
		expect(result.user?.id).toBe(user.id);
	});

	it('bulk delete needs 2-100 distinct ids', () => {
		const schema = DiscordEndpointInputSchemas.messagesBulkDelete;
		expect(schema.safeParse({ channel_id: '1', messages: ['1'] }).success).toBe(
			false,
		);
		expect(
			schema.safeParse({ channel_id: '1', messages: ['1', '1'] }).success,
		).toBe(false);
		expect(
			schema.safeParse({ channel_id: '1', messages: ['1', '2'] }).success,
		).toBe(true);
	});

	it('polls take 1-10 answers of up to 55 characters, open up to 32 days', () => {
		const schema = DiscordEndpointInputSchemas.pollsSend;
		const answers = (n: number) =>
			Array.from({ length: n }, (_, i) => ({ poll_media: { text: `A${i}` } }));
		const poll = (extra: Record<string, unknown>) => ({
			channel_id: '1',
			poll: { question: { text: 'Q' }, answers: answers(2), ...extra },
		});
		expect(schema.safeParse(poll({})).success).toBe(true);
		expect(schema.safeParse(poll({ answers: answers(11) })).success).toBe(
			false,
		);
		expect(schema.safeParse(poll({ duration: 769 })).success).toBe(false);
		expect(
			schema.safeParse(
				poll({ answers: [{ poll_media: { text: 'x'.repeat(56) } }] }),
			).success,
		).toBe(false);
	});
});

describe('message search while Discord is indexing', () => {
	const originalFetch = globalThis.fetch;
	afterEach(() => {
		globalThis.fetch = originalFetch;
	});

	it('explains the 202 "index not ready" answer instead of returning it as results', async () => {
		let fetched = 0;
		globalThis.fetch = (async () => {
			fetched++;
			return new Response(
				JSON.stringify({
					message: 'Index not yet available. Try again later',
					code: 110000,
					documents_indexed: 0,
					retry_after: 60,
				}),
				{ status: 202, headers: { 'Content-Type': 'application/json' } },
			);
		}) as typeof fetch;
		await expect(
			Messages.search(ctxFor('t'), { guild_id: '9', content: 'x' }),
		).rejects.toMatchObject({ code: 'search_index_not_ready' });
		expect(fetched).toBe(1);
	});

	it('parses results shaped like the docs', () => {
		const parsed: DiscordEndpointOutputs['messagesSearch'] =
			DiscordEndpointOutputSchemas.messagesSearch.parse(searchResult);
		expect(parsed.messages[0]?.[0]?.id).toBe(message.id);
	});
});
