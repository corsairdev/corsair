import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { HeartbeatContext } from '../index';
import { routes } from './routes';
import {
	heartbeatEndpointInputSchemas as inputs,
	heartbeatEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>(['customFields']);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex((part) => ownKeys.has(part));
	return (end < 0 ? path : path.slice(0, end + 1)).join('.');
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<HeartbeatContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Heartbeat ' +
					id +
					' input at ' +
					(place(input.error.issues[0]?.path) || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Heartbeat ' + id + ' response.'
					: 'Heartbeat accepted ' +
							id +
							', but its reply was not the documented one. Check the outcome before retrying.',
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
		list: operation('users.list'),
		find: operation('users.find'),
		get: operation('users.get'),
		create: operation('users.create'),
		createPending: operation('users.createPending'),
		update: operation('users.update'),
		completeLessons: operation('users.completeLessons'),
		remove: operation('users.remove'),
		reactivate: operation('users.reactivate'),
		listCompletedLessons: operation('users.listCompletedLessons'),
		getNotificationCount: operation('users.getNotificationCount'),
	},
	customFields: { list: operation('customFields.list') },
	roles: { list: operation('roles.list') },
	leads: { save: operation('leads.save') },
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		create: operation('groups.create'),
		update: operation('groups.update'),
		updateDetails: operation('groups.updateDetails'),
		remove: operation('groups.remove'),
		addUsers: operation('groups.addUsers'),
		removeUsers: operation('groups.removeUsers'),
	},
	channels: {
		list: operation('channels.list'),
		create: operation('channels.create'),
		update: operation('channels.update'),
		updateDetails: operation('channels.updateDetails'),
		remove: operation('channels.remove'),
	},
	voiceChannels: {
		create: operation('voiceChannels.create'),
		update: operation('voiceChannels.update'),
		updateDetails: operation('voiceChannels.updateDetails'),
	},
	channelCategories: {
		list: operation('channelCategories.list'),
		create: operation('channelCategories.create'),
		update: operation('channelCategories.update'),
		remove: operation('channelCategories.remove'),
	},
	threads: {
		list: operation('threads.list'),
		get: operation('threads.get'),
		create: operation('threads.create'),
	},
	comments: { create: operation('comments.create') },
	chatMessages: {
		list: operation('chatMessages.list'),
		send: operation('chatMessages.send'),
	},
	directMessages: {
		list: operation('directMessages.list'),
		openChat: operation('directMessages.openChat'),
		send: operation('directMessages.send'),
	},
	events: {
		list: operation('events.list'),
		get: operation('events.get'),
		create: operation('events.create'),
		update: operation('events.update'),
		updateDetails: operation('events.updateDetails'),
		remove: operation('events.remove'),
		listInstances: operation('events.listInstances'),
		listAttendance: operation('events.listAttendance'),
		listRsvps: operation('events.listRsvps'),
		addRsvp: operation('events.addRsvp'),
		removeRsvp: operation('events.removeRsvp'),
	},
	invitations: {
		list: operation('invitations.list'),
		create: operation('invitations.create'),
		addUsers: operation('invitations.addUsers'),
	},
	courses: { list: operation('courses.list') },
	lessons: {
		get: operation('lessons.get'),
		createDraft: operation('lessons.createDraft'),
		create: operation('lessons.create'),
		updateContent: operation('lessons.updateContent'),
		update: operation('lessons.update'),
	},
	videos: {
		list: operation('videos.list'),
		create: operation('videos.create'),
	},
	documents: {
		list: operation('documents.list'),
		get: operation('documents.get'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		remove: operation('webhooks.remove'),
	},
};
