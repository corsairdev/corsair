import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { VikunjaContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	vikunjaEndpointInputSchemas as inputs,
	vikunjaEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<VikunjaContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Vikunja ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, and the transport has already
		// refused an error, so any other answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read')
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Vikunja ${id} answered in a shape this operation does not know, at ${place}.`
					: `Vikunja accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	users: {
		getAvatar: operation('users.getAvatar'),
		search: operation('users.search'),
	},
	filters: {
		create: operation('filters.create'),
		get: operation('filters.get'),
		update: operation('filters.update'),
		delete: operation('filters.delete'),
	},
	server: { getInfo: operation('server.getInfo') },
	labels: {
		list: operation('labels.list'),
		create: operation('labels.create'),
		get: operation('labels.get'),
		update: operation('labels.update'),
		delete: operation('labels.delete'),
	},
	notifications: {
		list: operation('notifications.list'),
		markAllRead: operation('notifications.markAllRead'),
		deleteAll: operation('notifications.deleteAll'),
		setRead: operation('notifications.setRead'),
	},
	projects: {
		list: operation('projects.list'),
		create: operation('projects.create'),
		listDeleted: operation('projects.listDeleted'),
		emptyTrash: operation('projects.emptyTrash'),
		countDeleted: operation('projects.countDeleted'),
		get: operation('projects.get'),
		update: operation('projects.update'),
		setArchived: operation('projects.setArchived'),
		move: operation('projects.move'),
		delete: operation('projects.delete'),
		countContents: operation('projects.countContents'),
		deletePermanently: operation('projects.deletePermanently'),
		restore: operation('projects.restore'),
		duplicate: operation('projects.duplicate'),
		duplicateWithAccess: operation('projects.duplicateWithAccess'),
		getBackground: operation('projects.getBackground'),
		removeBackground: operation('projects.removeBackground'),
		setBackground: operation('projects.setBackground'),
		searchUsers: operation('projects.searchUsers'),
	},
	shares: {
		list: operation('shares.list'),
		create: operation('shares.create'),
		get: operation('shares.get'),
		delete: operation('shares.delete'),
	},
	tasks: {
		listInProject: operation('tasks.listInProject'),
		create: operation('tasks.create'),
		createMany: operation('tasks.createMany'),
		getByNumber: operation('tasks.getByNumber'),
		placeInBucket: operation('tasks.placeInBucket'),
		listInView: operation('tasks.listInView'),
		list: operation('tasks.list'),
		updateMany: operation('tasks.updateMany'),
		updateMatching: operation('tasks.updateMatching'),
		moveMany: operation('tasks.moveMany'),
		listDeleted: operation('tasks.listDeleted'),
		emptyTrash: operation('tasks.emptyTrash'),
		countDeleted: operation('tasks.countDeleted'),
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		move: operation('tasks.move'),
		delete: operation('tasks.delete'),
		duplicate: operation('tasks.duplicate'),
		deletePermanently: operation('tasks.deletePermanently'),
		setPosition: operation('tasks.setPosition'),
		markRead: operation('tasks.markRead'),
		restore: operation('tasks.restore'),
	},
	projectTeams: {
		list: operation('projectTeams.list'),
		add: operation('projectTeams.add'),
		setPermission: operation('projectTeams.setPermission'),
		remove: operation('projectTeams.remove'),
	},
	projectUsers: {
		list: operation('projectUsers.list'),
		add: operation('projectUsers.add'),
		setPermission: operation('projectUsers.setPermission'),
		remove: operation('projectUsers.remove'),
	},
	views: {
		list: operation('views.list'),
		create: operation('views.create'),
		get: operation('views.get'),
		update: operation('views.update'),
		setBuckets: operation('views.setBuckets'),
		delete: operation('views.delete'),
	},
	buckets: {
		list: operation('buckets.list'),
		create: operation('buckets.create'),
		listWithTasks: operation('buckets.listWithTasks'),
		update: operation('buckets.update'),
		delete: operation('buckets.delete'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		setEvents: operation('webhooks.setEvents'),
		delete: operation('webhooks.delete'),
		enable: operation('webhooks.enable'),
		listEvents: operation('webhooks.listEvents'),
	},
	assignees: {
		list: operation('assignees.list'),
		add: operation('assignees.add'),
		replace: operation('assignees.replace'),
		remove: operation('assignees.remove'),
	},
	attachments: {
		list: operation('attachments.list'),
		upload: operation('attachments.upload'),
		download: operation('attachments.download'),
		delete: operation('attachments.delete'),
		preview: operation('attachments.preview'),
	},
	comments: {
		list: operation('comments.list'),
		create: operation('comments.create'),
		get: operation('comments.get'),
		update: operation('comments.update'),
		delete: operation('comments.delete'),
	},
	taskLabels: {
		list: operation('taskLabels.list'),
		add: operation('taskLabels.add'),
		replace: operation('taskLabels.replace'),
		remove: operation('taskLabels.remove'),
	},
	references: {
		list: operation('references.list'),
		set: operation('references.set'),
		get: operation('references.get'),
		delete: operation('references.delete'),
	},
	relations: {
		create: operation('relations.create'),
		delete: operation('relations.delete'),
	},
	teams: {
		list: operation('teams.list'),
		create: operation('teams.create'),
		get: operation('teams.get'),
		update: operation('teams.update'),
		setPublic: operation('teams.setPublic'),
		delete: operation('teams.delete'),
		addMember: operation('teams.addMember'),
		removeMember: operation('teams.removeMember'),
		toggleMemberAdmin: operation('teams.toggleMemberAdmin'),
	},
	user: {
		getTokenPermissions: operation('user.getTokenPermissions'),
		get: operation('user.get'),
	},
	reactions: {
		list: operation('reactions.list'),
		add: operation('reactions.add'),
		remove: operation('reactions.remove'),
	},
};
