import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { ZammadContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	zammadEndpointInputSchemas as inputs,
	zammadEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ZammadContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Zammad ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const call = (key: string) =>
			send(key, id, input.data as Record<string, unknown>);
		const raw = await call(ctx.key).catch(async (error) => {
			// Core renews an expired sign-in for reads only. The server turned this change
			// away before doing anything, so it is sent once more with the new token.
			const { _refreshAuth: renew } = ctx as {
				_refreshAuth?: () => Promise<string>;
			};
			if (
				!renew ||
				routes[id].riskLevel === 'read' ||
				!(error instanceof ApiError) ||
				error.status !== 401
			)
				throw error;
			return call(await renew());
		});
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
					? `Zammad ${id} answered in a shape this operation does not know, at ${place}.`
					: `Zammad accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	tickets: {
		list: operation('tickets.list'),
		create: operation('tickets.create'),
		createPublic: operation('tickets.createPublic'),
		createWithEmail: operation('tickets.createWithEmail'),
		search: operation('tickets.search'),
		filter: operation('tickets.filter'),
		get: operation('tickets.get'),
		update: operation('tickets.update'),
		moveToGroup: operation('tickets.moveToGroup'),
		setCustomer: operation('tickets.setCustomer'),
		delete: operation('tickets.delete'),
		getHistory: operation('tickets.getHistory'),
		listByCustomer: operation('tickets.listByCustomer'),
		getStats: operation('tickets.getStats'),
		updateMany: operation('tickets.updateMany'),
		applyMacro: operation('tickets.applyMacro'),
		merge: operation('tickets.merge'),
		summarize: operation('tickets.summarize'),
	},
	articles: {
		listByTicket: operation('articles.listByTicket'),
		get: operation('articles.get'),
		setVisibility: operation('articles.setVisibility'),
		delete: operation('articles.delete'),
		addNote: operation('articles.addNote'),
		addPublic: operation('articles.addPublic'),
		sendEmail: operation('articles.sendEmail'),
		sendMessage: operation('articles.sendMessage'),
		getAttachment: operation('articles.getAttachment'),
		getRawEmail: operation('articles.getRawEmail'),
	},
	tags: {
		list: operation('tags.list'),
		add: operation('tags.add'),
		remove: operation('tags.remove'),
		search: operation('tags.search'),
		listAll: operation('tags.listAll'),
		create: operation('tags.create'),
		rename: operation('tags.rename'),
		delete: operation('tags.delete'),
	},
	links: {
		list: operation('links.list'),
		add: operation('links.add'),
		remove: operation('links.remove'),
	},
	mentions: {
		list: operation('mentions.list'),
		follow: operation('mentions.follow'),
		unfollow: operation('mentions.unfollow'),
	},
	timeEntries: {
		list: operation('timeEntries.list'),
		create: operation('timeEntries.create'),
		get: operation('timeEntries.get'),
		update: operation('timeEntries.update'),
		delete: operation('timeEntries.delete'),
	},
	timeReports: {
		byActivity: operation('timeReports.byActivity'),
		byTicket: operation('timeReports.byTicket'),
		byCustomer: operation('timeReports.byCustomer'),
		byOrganization: operation('timeReports.byOrganization'),
	},
	timeTypes: {
		list: operation('timeTypes.list'),
		create: operation('timeTypes.create'),
		update: operation('timeTypes.update'),
	},
	users: {
		getMe: operation('users.getMe'),
		list: operation('users.list'),
		create: operation('users.create'),
		invite: operation('users.invite'),
		search: operation('users.search'),
		get: operation('users.get'),
		update: operation('users.update'),
		setLogin: operation('users.setLogin'),
		setActive: operation('users.setActive'),
		setRoles: operation('users.setRoles'),
		setGroups: operation('users.setGroups'),
		setOrganizations: operation('users.setOrganizations'),
		delete: operation('users.delete'),
		getHistory: operation('users.getHistory'),
	},
	organizations: {
		list: operation('organizations.list'),
		create: operation('organizations.create'),
		search: operation('organizations.search'),
		get: operation('organizations.get'),
		update: operation('organizations.update'),
		setSharing: operation('organizations.setSharing'),
		setMembers: operation('organizations.setMembers'),
		setActive: operation('organizations.setActive'),
		delete: operation('organizations.delete'),
		getHistory: operation('organizations.getHistory'),
	},
	groups: {
		list: operation('groups.list'),
		create: operation('groups.create'),
		search: operation('groups.search'),
		get: operation('groups.get'),
		update: operation('groups.update'),
		delete: operation('groups.delete'),
	},
	roles: {
		list: operation('roles.list'),
		create: operation('roles.create'),
		search: operation('roles.search'),
		get: operation('roles.get'),
		update: operation('roles.update'),
	},
	states: {
		list: operation('states.list'),
		create: operation('states.create'),
		get: operation('states.get'),
		update: operation('states.update'),
		delete: operation('states.delete'),
	},
	priorities: {
		list: operation('priorities.list'),
		create: operation('priorities.create'),
		get: operation('priorities.get'),
		update: operation('priorities.update'),
		delete: operation('priorities.delete'),
	},
	overviews: {
		listMine: operation('overviews.listMine'),
		getTickets: operation('overviews.getTickets'),
		list: operation('overviews.list'),
		create: operation('overviews.create'),
		search: operation('overviews.search'),
		get: operation('overviews.get'),
		update: operation('overviews.update'),
		delete: operation('overviews.delete'),
		reorder: operation('overviews.reorder'),
	},
	macros: {
		list: operation('macros.list'),
		create: operation('macros.create'),
		search: operation('macros.search'),
		get: operation('macros.get'),
		update: operation('macros.update'),
		delete: operation('macros.delete'),
	},
	triggers: {
		list: operation('triggers.list'),
		create: operation('triggers.create'),
		search: operation('triggers.search'),
		get: operation('triggers.get'),
		update: operation('triggers.update'),
		delete: operation('triggers.delete'),
	},
	jobs: {
		list: operation('jobs.list'),
		create: operation('jobs.create'),
		search: operation('jobs.search'),
		get: operation('jobs.get'),
		update: operation('jobs.update'),
		delete: operation('jobs.delete'),
		run: operation('jobs.run'),
	},
	slas: {
		list: operation('slas.list'),
		create: operation('slas.create'),
		get: operation('slas.get'),
		update: operation('slas.update'),
		delete: operation('slas.delete'),
	},
	calendars: {
		list: operation('calendars.list'),
		create: operation('calendars.create'),
		get: operation('calendars.get'),
		update: operation('calendars.update'),
		delete: operation('calendars.delete'),
	},
	textModules: {
		list: operation('textModules.list'),
		create: operation('textModules.create'),
		search: operation('textModules.search'),
		get: operation('textModules.get'),
		update: operation('textModules.update'),
		delete: operation('textModules.delete'),
	},
	templates: {
		list: operation('templates.list'),
		create: operation('templates.create'),
		search: operation('templates.search'),
		get: operation('templates.get'),
		update: operation('templates.update'),
		delete: operation('templates.delete'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		search: operation('webhooks.search'),
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
		preview: operation('webhooks.preview'),
	},
	reportProfiles: {
		list: operation('reportProfiles.list'),
		create: operation('reportProfiles.create'),
		search: operation('reportProfiles.search'),
		get: operation('reportProfiles.get'),
		update: operation('reportProfiles.update'),
		delete: operation('reportProfiles.delete'),
	},
	workflows: {
		list: operation('workflows.list'),
		create: operation('workflows.create'),
		search: operation('workflows.search'),
		get: operation('workflows.get'),
		update: operation('workflows.update'),
		delete: operation('workflows.delete'),
	},
	signatures: {
		list: operation('signatures.list'),
		create: operation('signatures.create'),
		get: operation('signatures.get'),
		update: operation('signatures.update'),
	},
	emailAddresses: {
		list: operation('emailAddresses.list'),
		create: operation('emailAddresses.create'),
		get: operation('emailAddresses.get'),
		update: operation('emailAddresses.update'),
		delete: operation('emailAddresses.delete'),
	},
	objects: {
		list: operation('objects.list'),
		create: operation('objects.create'),
		get: operation('objects.get'),
		update: operation('objects.update'),
		delete: operation('objects.delete'),
		applyChanges: operation('objects.applyChanges'),
		discardChanges: operation('objects.discardChanges'),
	},
	notifications: {
		list: operation('notifications.list'),
		get: operation('notifications.get'),
		setSeen: operation('notifications.setSeen'),
		delete: operation('notifications.delete'),
		markAllRead: operation('notifications.markAllRead'),
		deleteAll: operation('notifications.deleteAll'),
	},
	checklists: {
		get: operation('checklists.get'),
		update: operation('checklists.update'),
		delete: operation('checklists.delete'),
		create: operation('checklists.create'),
	},
	checklistItems: {
		get: operation('checklistItems.get'),
		update: operation('checklistItems.update'),
		delete: operation('checklistItems.delete'),
		create: operation('checklistItems.create'),
		createMany: operation('checklistItems.createMany'),
	},
	checklistTemplates: {
		list: operation('checklistTemplates.list'),
		create: operation('checklistTemplates.create'),
		get: operation('checklistTemplates.get'),
		update: operation('checklistTemplates.update'),
		delete: operation('checklistTemplates.delete'),
	},
	sharedDrafts: {
		get: operation('sharedDrafts.get'),
		set: operation('sharedDrafts.set'),
		delete: operation('sharedDrafts.delete'),
	},
	knowledgeBase: {
		load: operation('knowledgeBase.load'),
		get: operation('knowledgeBase.get'),
		search: operation('knowledgeBase.search'),
		update: operation('knowledgeBase.update'),
		getPermissions: operation('knowledgeBase.getPermissions'),
		setPermissions: operation('knowledgeBase.setPermissions'),
	},
	kbCategories: {
		get: operation('kbCategories.get'),
		update: operation('kbCategories.update'),
		delete: operation('kbCategories.delete'),
		create: operation('kbCategories.create'),
		getPermissions: operation('kbCategories.getPermissions'),
		setPermissions: operation('kbCategories.setPermissions'),
		reorderRoot: operation('kbCategories.reorderRoot'),
		reorderChildren: operation('kbCategories.reorderChildren'),
		reorderAnswers: operation('kbCategories.reorderAnswers'),
	},
	kbAnswers: {
		get: operation('kbAnswers.get'),
		update: operation('kbAnswers.update'),
		delete: operation('kbAnswers.delete'),
		create: operation('kbAnswers.create'),
		publish: operation('kbAnswers.publish'),
		makeInternal: operation('kbAnswers.makeInternal'),
		archive: operation('kbAnswers.archive'),
		unarchive: operation('kbAnswers.unarchive'),
		addAttachment: operation('kbAnswers.addAttachment'),
		deleteAttachment: operation('kbAnswers.deleteAttachment'),
	},
	search: { all: operation('search.all') },
	auditLogs: {
		list: operation('auditLogs.list'),
		search: operation('auditLogs.search'),
		get: operation('auditLogs.get'),
	},
	privacyTasks: {
		list: operation('privacyTasks.list'),
		create: operation('privacyTasks.create'),
		get: operation('privacyTasks.get'),
	},
};
