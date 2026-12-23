import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { TwistContext } from '../index';
import { routes } from './routes';
import {
	twistEndpointInputSchemas as inputs,
	twistEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<TwistContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Twist ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await sendAuthorized(
			ctx,
			id,
			// The selected route determines the JSON shape. Validate it before accessing its fields.
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Twist ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	users: {
		current: operation('users.current'),
		updateProfile: operation('users.updateProfile'),
		updateAvatar: operation('users.updateAvatar'),
		heartbeat: operation('users.heartbeat'),
		resetPresence: operation('users.resetPresence'),
		isConnectedToGoogle: operation('users.isConnectedToGoogle'),
		disconnectGoogle: operation('users.disconnectGoogle'),
	},
	workspaces: {
		get: operation('workspaces.get'),
		getDefault: operation('workspaces.getDefault'),
		list: operation('workspaces.list'),
		add: operation('workspaces.add'),
		update: operation('workspaces.update'),

		getPublicChannels: operation('workspaces.getPublicChannels'),
	},
	groups: {
		get: operation('groups.get'),
		list: operation('groups.list'),
		add: operation('groups.add'),
		createEmpty: operation('groups.createEmpty'),
		update: operation('groups.update'),
		remove: operation('groups.remove'),
		addUser: operation('groups.addUser'),
		addUsers: operation('groups.addUsers'),
		removeUser: operation('groups.removeUser'),
		removeUsers: operation('groups.removeUsers'),
	},
	channels: {
		get: operation('channels.get'),
		list: operation('channels.list'),
		add: operation('channels.add'),
		update: operation('channels.update'),
		rename: operation('channels.rename'),
		archive: operation('channels.archive'),
		unarchive: operation('channels.unarchive'),
		favorite: operation('channels.favorite'),
		unfavorite: operation('channels.unfavorite'),
		remove: operation('channels.remove'),
		addUser: operation('channels.addUser'),
		addUsers: operation('channels.addUsers'),
		removeUser: operation('channels.removeUser'),
		removeUsers: operation('channels.removeUsers'),
	},
	threads: {
		get: operation('threads.get'),
		list: operation('threads.list'),
		add: operation('threads.add'),
		update: operation('threads.update'),
		remove: operation('threads.remove'),
		star: operation('threads.star'),
		unstar: operation('threads.unstar'),
		pin: operation('threads.pin'),
		unpin: operation('threads.unpin'),
		moveToChannel: operation('threads.moveToChannel'),
		getUnread: operation('threads.getUnread'),
		markRead: operation('threads.markRead'),
		markUnread: operation('threads.markUnread'),
		markUnreadForOthers: operation('threads.markUnreadForOthers'),
		markAllRead: operation('threads.markAllRead'),
		clearUnread: operation('threads.clearUnread'),
		mute: operation('threads.mute'),
		unmute: operation('threads.unmute'),
	},
	comments: {
		get: operation('comments.get'),
		list: operation('comments.list'),
		add: operation('comments.add'),
		update: operation('comments.update'),
		remove: operation('comments.remove'),
		markPosition: operation('comments.markPosition'),
	},
	conversations: {
		get: operation('conversations.get'),
		getOrCreate: operation('conversations.getOrCreate'),
		list: operation('conversations.list'),
		update: operation('conversations.update'),
		addUser: operation('conversations.addUser'),
		addUsers: operation('conversations.addUsers'),
		removeUser: operation('conversations.removeUser'),
		removeUsers: operation('conversations.removeUsers'),
		archive: operation('conversations.archive'),
		unarchive: operation('conversations.unarchive'),
		getUnread: operation('conversations.getUnread'),
		markRead: operation('conversations.markRead'),
		markUnread: operation('conversations.markUnread'),
		mute: operation('conversations.mute'),
		unmute: operation('conversations.unmute'),
	},
	messages: {
		get: operation('messages.get'),
		list: operation('messages.list'),
		add: operation('messages.add'),
		update: operation('messages.update'),
		remove: operation('messages.remove'),
	},
	attachments: {
		upload: operation('attachments.upload'),
		remove: operation('attachments.remove'),
	},
	reactions: {
		get: operation('reactions.get'),
		add: operation('reactions.add'),
		remove: operation('reactions.remove'),
	},
	inbox: {
		list: operation('inbox.list'),
		archiveAll: operation('inbox.archiveAll'),
		archive: operation('inbox.archive'),
		unarchive: operation('inbox.unarchive'),
		markAllRead: operation('inbox.markAllRead'),
		getCount: operation('inbox.getCount'),
	},
	search: {
		all: operation('search.all'),
		thread: operation('search.thread'),
		conversation: operation('search.conversation'),
	},
	autocomplete: { threads: operation('autocomplete.threads') },
	notifications: {
		get: operation('notifications.get'),
		update: operation('notifications.update'),
		updateMany: operation('notifications.updateMany'),
	},
	urlJoin: {
		get: operation('urlJoin.get'),
		issueInviteLink: operation('urlJoin.issueInviteLink'),
		disable: operation('urlJoin.disable'),
		joinWorkspace: operation('urlJoin.joinWorkspace'),
	},
	loopIn: {
		getOrCreate: operation('loopIn.getOrCreate'),
		disable: operation('loopIn.disable'),
	},
	workspaceUsers: {
		list: operation('workspaceUsers.list'),
		getIds: operation('workspaceUsers.getIds'),
		add: operation('workspaceUsers.add'),
		resendInvite: operation('workspaceUsers.resendInvite'),
		update: operation('workspaceUsers.update'),
		remove: operation('workspaceUsers.remove'),
		get: operation('workspaceUsers.get'),
		getByEmail: operation('workspaceUsers.getByEmail'),
		getInfo: operation('workspaceUsers.getInfo'),
		getLocalTime: operation('workspaceUsers.getLocalTime'),
	},
	hooks: {
		subscribe: operation('hooks.subscribe'),
		unsubscribe: operation('hooks.unsubscribe'),
	},
};
