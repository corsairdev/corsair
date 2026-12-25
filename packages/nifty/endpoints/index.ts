import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { NiftyContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	niftyEndpointInputSchemas as inputs,
	niftyEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names from a request or reply as they go into an error. A name can be data, such as an email address, so only what looks like a field is repeated. */
const field = (name: PropertyKey) =>
	/^(\d{1,4}|[a-z_][\w-]{0,63})$/i.test(String(name))
		? String(name)
		: '(name left out)';
const place = (issue: z.core.$ZodIssue | undefined, top: string) =>
	issue?.path.map(field).join('.') || top;
const reason = (issue: z.core.$ZodIssue | undefined) =>
	issue?.code === 'unrecognized_keys'
		? `there is no field ${issue.keys.map(field).join(', ')}`
		: (issue?.message ?? 'not accepted');

/** Core renews a refused token for reads. A 401 means that nothing ran, so a change is sent once more here. */
async function authorized(
	ctx: NiftyContext & { _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Parameters<typeof send>[2],
) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth ||
			routes[id].riskLevel === 'read'
		)
			throw error;
		return send(await ctx._refreshAuth(), id, args);
	}
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<NiftyContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Nifty ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await authorized(
			ctx,
			id,
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, so an object that reports no error means that it is done. false, 0 or a word does not.
		if (
			!output.success &&
			empty &&
			riskLevel !== 'read' &&
			(raw === true || typeof raw === 'object')
		)
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Nifty ${id} answered in a shape this operation does not know, at ${where}.`
					: `Nifty accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	activities: {
		list: operation('activities.list'),
		get: operation('activities.get'),
	},
	actors: { list: operation('actors.list'), get: operation('actors.get') },
	chats: {
		list: operation('chats.list'),
		create: operation('chats.create'),
		get: operation('chats.get'),
		update: operation('chats.update'),
		delete: operation('chats.delete'),
		search: operation('chats.search'),
	},
	checkIns: {
		list: operation('checkIns.list'),
		create: operation('checkIns.create'),
		get: operation('checkIns.get'),
		update: operation('checkIns.update'),
		delete: operation('checkIns.delete'),
		search: operation('checkIns.search'),
		addAssignees: operation('checkIns.addAssignees'),
		removeAssignees: operation('checkIns.removeAssignees'),
		addSubscribers: operation('checkIns.addSubscribers'),
		removeSubscribers: operation('checkIns.removeSubscribers'),
	},
	checkInRequests: {
		list: operation('checkInRequests.list'),
		create: operation('checkInRequests.create'),
		get: operation('checkInRequests.get'),
		delete: operation('checkInRequests.delete'),
		addAssignees: operation('checkInRequests.addAssignees'),
		removeAssignees: operation('checkInRequests.removeAssignees'),
	},
	checklists: {
		list: operation('checklists.list'),
		create: operation('checklists.create'),
		get: operation('checklists.get'),
		update: operation('checklists.update'),
		delete: operation('checklists.delete'),
	},
	checklistItems: {
		list: operation('checklistItems.list'),
		create: operation('checklistItems.create'),
		get: operation('checklistItems.get'),
		update: operation('checklistItems.update'),
		delete: operation('checklistItems.delete'),
	},
	customFields: {
		list: operation('customFields.list'),
		get: operation('customFields.get'),
	},
	documents: {
		list: operation('documents.list'),
		create: operation('documents.create'),
		get: operation('documents.get'),
		update: operation('documents.update'),
		delete: operation('documents.delete'),
		search: operation('documents.search'),
		addLabels: operation('documents.addLabels'),
		removeLabels: operation('documents.removeLabels'),
		getContent: operation('documents.getContent'),
		append: operation('documents.append'),
		editText: operation('documents.editText'),
		restore: operation('documents.restore'),
	},
	files: {
		list: operation('files.list'),
		upload: operation('files.upload'),
		get: operation('files.get'),
		update: operation('files.update'),
		delete: operation('files.delete'),
		search: operation('files.search'),
		addSubscribers: operation('files.addSubscribers'),
		removeSubscribers: operation('files.removeSubscribers'),
		addLabels: operation('files.addLabels'),
		removeLabels: operation('files.removeLabels'),
		uploadFromUrl: operation('files.uploadFromUrl'),
		restore: operation('files.restore'),
	},
	forms: { list: operation('forms.list'), get: operation('forms.get') },
	goals: {
		list: operation('goals.list'),
		create: operation('goals.create'),
		get: operation('goals.get'),
		update: operation('goals.update'),
		setAccess: operation('goals.setAccess'),
		delete: operation('goals.delete'),
		search: operation('goals.search'),
	},
	goalGroups: {
		list: operation('goalGroups.list'),
		create: operation('goalGroups.create'),
		get: operation('goalGroups.get'),
		update: operation('goalGroups.update'),
		delete: operation('goalGroups.delete'),
		search: operation('goalGroups.search'),
	},
	labels: {
		list: operation('labels.list'),
		create: operation('labels.create'),
		get: operation('labels.get'),
		update: operation('labels.update'),
		delete: operation('labels.delete'),
		search: operation('labels.search'),
		restore: operation('labels.restore'),
	},
	lists: {
		list: operation('lists.list'),
		create: operation('lists.create'),
		get: operation('lists.get'),
		update: operation('lists.update'),
		delete: operation('lists.delete'),
		search: operation('lists.search'),
		addAssignees: operation('lists.addAssignees'),
		removeAssignees: operation('lists.removeAssignees'),
		hideFromRoles: operation('lists.hideFromRoles'),
		showToRoles: operation('lists.showToRoles'),
		addGoals: operation('lists.addGoals'),
		removeGoals: operation('lists.removeGoals'),
	},
	members: {
		list: operation('members.list'),
		invite: operation('members.invite'),
		get: operation('members.get'),
		update: operation('members.update'),
		setRole: operation('members.setRole'),
		remove: operation('members.remove'),
		me: operation('members.me'),
	},
	messages: {
		list: operation('messages.list'),
		create: operation('messages.create'),
		get: operation('messages.get'),
		update: operation('messages.update'),
		delete: operation('messages.delete'),
		search: operation('messages.search'),
		restore: operation('messages.restore'),
	},
	notifications: {
		list: operation('notifications.list'),
		get: operation('notifications.get'),
		countUnread: operation('notifications.countUnread'),
		markRead: operation('notifications.markRead'),
	},
	portfolios: {
		list: operation('portfolios.list'),
		create: operation('portfolios.create'),
		get: operation('portfolios.get'),
		update: operation('portfolios.update'),
		setOwner: operation('portfolios.setOwner'),
		delete: operation('portfolios.delete'),
		search: operation('portfolios.search'),
		addMembers: operation('portfolios.addMembers'),
		removeMembers: operation('portfolios.removeMembers'),
		restore: operation('portfolios.restore'),
	},
	projects: {
		list: operation('projects.list'),
		create: operation('projects.create'),
		get: operation('projects.get'),
		update: operation('projects.update'),
		setAccess: operation('projects.setAccess'),
		delete: operation('projects.delete'),
		search: operation('projects.search'),
		transfer: operation('projects.transfer'),
		addMember: operation('projects.addMember'),
		removeMember: operation('projects.removeMember'),
		listTemplates: operation('projects.listTemplates'),
		createFromTemplate: operation('projects.createFromTemplate'),
		restore: operation('projects.restore'),
	},
	projectActivities: {
		list: operation('projectActivities.list'),
		get: operation('projectActivities.get'),
	},
	projectFolders: {
		list: operation('projectFolders.list'),
		create: operation('projectFolders.create'),
		get: operation('projectFolders.get'),
		update: operation('projectFolders.update'),
		delete: operation('projectFolders.delete'),
	},
	recurringRules: {
		list: operation('recurringRules.list'),
		create: operation('recurringRules.create'),
		get: operation('recurringRules.get'),
		update: operation('recurringRules.update'),
		delete: operation('recurringRules.delete'),
	},
	reminders: {
		list: operation('reminders.list'),
		create: operation('reminders.create'),
		get: operation('reminders.get'),
		update: operation('reminders.update'),
		delete: operation('reminders.delete'),
	},
	roles: {
		list: operation('roles.list'),
		create: operation('roles.create'),
		get: operation('roles.get'),
		update: operation('roles.update'),
		delete: operation('roles.delete'),
		search: operation('roles.search'),
	},
	statuses: {
		list: operation('statuses.list'),
		create: operation('statuses.create'),
		get: operation('statuses.get'),
		update: operation('statuses.update'),
		setRules: operation('statuses.setRules'),
		delete: operation('statuses.delete'),
		search: operation('statuses.search'),
		addApprovers: operation('statuses.addApprovers'),
		removeApprovers: operation('statuses.removeApprovers'),
		hideFromRoles: operation('statuses.hideFromRoles'),
		showToRoles: operation('statuses.showToRoles'),
	},
	tasks: {
		list: operation('tasks.list'),
		create: operation('tasks.create'),
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		replaceLinks: operation('tasks.replaceLinks'),
		move: operation('tasks.move'),
		setClientVisible: operation('tasks.setClientVisible'),
		delete: operation('tasks.delete'),
		search: operation('tasks.search'),
		addAssignees: operation('tasks.addAssignees'),
		removeAssignees: operation('tasks.removeAssignees'),
		addLabels: operation('tasks.addLabels'),
		removeLabels: operation('tasks.removeLabels'),
		addSubscribers: operation('tasks.addSubscribers'),
		removeSubscribers: operation('tasks.removeSubscribers'),
		hideFromRoles: operation('tasks.hideFromRoles'),
		showToRoles: operation('tasks.showToRoles'),
		addConnectedTasks: operation('tasks.addConnectedTasks'),
		removeConnectedTasks: operation('tasks.removeConnectedTasks'),
		createTree: operation('tasks.createTree'),
		attachDocument: operation('tasks.attachDocument'),
		detachDocument: operation('tasks.detachDocument'),
		getInputSchema: operation('tasks.getInputSchema'),
	},
	taskHandoffs: {
		list: operation('taskHandoffs.list'),
		create: operation('taskHandoffs.create'),
		get: operation('taskHandoffs.get'),
		delete: operation('taskHandoffs.delete'),
	},
	taskRequests: {
		list: operation('taskRequests.list'),
		get: operation('taskRequests.get'),
		ask: operation('taskRequests.ask'),
		edit: operation('taskRequests.edit'),
		respond: operation('taskRequests.respond'),
		askAgain: operation('taskRequests.askAgain'),
		decline: operation('taskRequests.decline'),
		askForInfo: operation('taskRequests.askForInfo'),
		withdraw: operation('taskRequests.withdraw'),
		discard: operation('taskRequests.discard'),
		retryStep: operation('taskRequests.retryStep'),
		stageUpload: operation('taskRequests.stageUpload'),
		listEligiblePeople: operation('taskRequests.listEligiblePeople'),
		listReceived: operation('taskRequests.listReceived'),
		listSent: operation('taskRequests.listSent'),
	},
	timeEntries: {
		list: operation('timeEntries.list'),
		create: operation('timeEntries.create'),
		get: operation('timeEntries.get'),
		update: operation('timeEntries.update'),
		delete: operation('timeEntries.delete'),
		search: operation('timeEntries.search'),
		start: operation('timeEntries.start'),
		stop: operation('timeEntries.stop'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
		test: operation('webhooks.test'),
		rotateSecret: operation('webhooks.rotateSecret'),
		listDeliveries: operation('webhooks.listDeliveries'),
		restore: operation('webhooks.restore'),
	},
};
