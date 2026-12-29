import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { DoubleHqContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	doublehqEndpointInputSchemas as inputs,
	doublehqEndpointOutputSchemas as outputs,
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

/** `true`, an empty object or list, or an object that says no more than that it worked. */
// The reply has passed no schema yet.
const yes = (raw: unknown) =>
	raw === true ||
	(typeof raw === 'object' &&
		Object.entries(raw ?? {}).every(
			([name, value]) =>
				(['success', 'ok'].includes(name) && value === true) ||
				(name === 'status' && /^(ok|success)$/i.test(String(value))),
		));

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<DoubleHqContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Double ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Beside no answer, only a plain yes means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && yes(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Double ${id} answered in a shape this operation does not know, at ${where}.`
					: `Double accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	activity: {
		list: operation('activity.list'),
		count: operation('activity.count'),
	},
	branches: { list: operation('branches.list') },
	clients: {
		list: operation('clients.list'),
		create: operation('clients.create'),
		count: operation('clients.count'),
		get: operation('clients.get'),
		getAssignments: operation('clients.getAssignments'),
		listContacts: operation('clients.listContacts'),
		countSummaries: operation('clients.countSummaries'),
		listSummaries: operation('clients.listSummaries'),
		listAttachments: operation('clients.listAttachments'),
		getDetails: operation('clients.getDetails'),
		replaceDetails: operation('clients.replaceDetails'),
	},
	closes: {
		listForClient: operation('closes.listForClient'),
		create: operation('closes.create'),
		count: operation('closes.count'),
		list: operation('closes.list'),
	},
	files: {
		listWithLinks: operation('files.listWithLinks'),
		list: operation('files.list'),
		createFolder: operation('files.createFolder'),
		upload: operation('files.upload'),
		count: operation('files.count'),
		rename: operation('files.rename'),
		move: operation('files.move'),
		trash: operation('files.trash'),
	},
	comments: {
		list: operation('comments.list'),
		count: operation('comments.count'),
	},
	contacts: {
		list: operation('contacts.list'),
		create: operation('contacts.create'),
		get: operation('contacts.get'),
		rename: operation('contacts.rename'),
		setAccess: operation('contacts.setAccess'),
	},
	notes: { get: operation('notes.get'), create: operation('notes.create') },
	emails: { list: operation('emails.list'), count: operation('emails.count') },
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		count: operation('webhooks.count'),
		delete: operation('webhooks.delete'),
	},
	metrics: {
		listTabs: operation('metrics.listTabs'),
		createTab: operation('metrics.createTab'),
		renameTab: operation('metrics.renameTab'),
		deleteTab: operation('metrics.deleteTab'),
		listVariables: operation('metrics.listVariables'),
		createVariable: operation('metrics.createVariable'),
		updateVariable: operation('metrics.updateVariable'),
		deleteVariable: operation('metrics.deleteVariable'),
		listVisuals: operation('metrics.listVisuals'),
		createVisual: operation('metrics.createVisual'),
		arrangeVisuals: operation('metrics.arrangeVisuals'),
		updateVisual: operation('metrics.updateVisual'),
		deleteVisual: operation('metrics.deleteVisual'),
	},
	organizers: {
		list: operation('organizers.list'),
		create: operation('organizers.create'),
		count: operation('organizers.count'),
		listTemplates: operation('organizers.listTemplates'),
		applyTemplate: operation('organizers.applyTemplate'),
		applyTemplateAndPublish: operation('organizers.applyTemplateAndPublish'),
		get: operation('organizers.get'),
		rename: operation('organizers.rename'),
		setVisibility: operation('organizers.setVisibility'),
		replaceContent: operation('organizers.replaceContent'),
		complete: operation('organizers.complete'),
		getResponses: operation('organizers.getResponses'),
		updateResponses: operation('organizers.updateResponses'),
	},
	posts: {
		list: operation('posts.list'),
		create: operation('posts.create'),
		get: operation('posts.get'),
	},
	projects: {
		count: operation('projects.count'),
		list: operation('projects.list'),
	},
	properties: {
		listColumns: operation('properties.listColumns'),
		countColumns: operation('properties.countColumns'),
		listForColumn: operation('properties.listForColumn'),
		countForColumn: operation('properties.countForColumn'),
		listForClient: operation('properties.listForClient'),
		create: operation('properties.create'),
		countForClient: operation('properties.countForClient'),
		update: operation('properties.update'),
		delete: operation('properties.delete'),
	},
	reports: {
		getProfitAndLoss: operation('reports.getProfitAndLoss'),
		getBalanceSheet: operation('reports.getBalanceSheet'),
		getCashFlow: operation('reports.getCashFlow'),
	},
	sections: { list: operation('sections.list') },
	taskTemplates: {
		list: operation('taskTemplates.list'),
		apply: operation('taskTemplates.apply'),
	},
	tasks: {
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		list: operation('tasks.list'),
		count: operation('tasks.count'),
	},
	customTasks: {
		get: operation('customTasks.get'),
		update: operation('customTasks.update'),
		list: operation('customTasks.list'),
		create: operation('customTasks.create'),
		count: operation('customTasks.count'),
	},
	timers: { list: operation('timers.list'), count: operation('timers.count') },
	users: {
		list: operation('users.list'),
		invite: operation('users.invite'),
		count: operation('users.count'),
		get: operation('users.get'),
		rename: operation('users.rename'),
		setAccess: operation('users.setAccess'),
		delete: operation('users.delete'),
		listBranches: operation('users.listBranches'),
		grantBranch: operation('users.grantBranch'),
		revokeBranch: operation('users.revokeBranch'),
		setPersonalInbox: operation('users.setPersonalInbox'),
		setEmailAccess: operation('users.setEmailAccess'),
	},
};
