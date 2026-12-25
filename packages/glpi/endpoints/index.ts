import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { GlpiContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	glpiEndpointInputSchemas as inputs,
	glpiEndpointOutputSchemas as outputs,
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

/** No answer, `null` or `{}`. Anything else, such as `false` or a message, can be a refusal. */
// The reply has passed no schema yet.
const nothing = (raw: unknown) => raw === null || JSON.stringify(raw) === '{}';

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<GlpiContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid GLPI ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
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
		// Nothing has to come back from this change. Only an empty answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && nothing(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `GLPI ${id} answered in a shape this operation does not know, at ${where}.`
					: `GLPI accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	session: { get: operation('session.get') },
	entities: {
		list: operation('entities.list'),
		get: operation('entities.get'),
	},
	tickets: {
		list: operation('tickets.list'),
		create: operation('tickets.create'),
		get: operation('tickets.get'),
		update: operation('tickets.update'),
		delete: operation('tickets.delete'),
	},
	changes: {
		list: operation('changes.list'),
		create: operation('changes.create'),
		get: operation('changes.get'),
		update: operation('changes.update'),
		delete: operation('changes.delete'),
	},
	problems: {
		list: operation('problems.list'),
		create: operation('problems.create'),
		get: operation('problems.get'),
		update: operation('problems.update'),
		delete: operation('problems.delete'),
	},
	timeline: { list: operation('timeline.list') },
	followups: {
		list: operation('followups.list'),
		create: operation('followups.create'),
		get: operation('followups.get'),
		update: operation('followups.update'),
		delete: operation('followups.delete'),
	},
	ticketTasks: {
		list: operation('ticketTasks.list'),
		create: operation('ticketTasks.create'),
		get: operation('ticketTasks.get'),
		update: operation('ticketTasks.update'),
		delete: operation('ticketTasks.delete'),
	},
	solutions: {
		list: operation('solutions.list'),
		create: operation('solutions.create'),
		get: operation('solutions.get'),
		update: operation('solutions.update'),
		delete: operation('solutions.delete'),
	},
	approvals: {
		list: operation('approvals.list'),
		request: operation('approvals.request'),
		get: operation('approvals.get'),
		answer: operation('approvals.answer'),
		delete: operation('approvals.delete'),
	},
	attachments: { list: operation('attachments.list') },
	team: {
		list: operation('team.list'),
		add: operation('team.add'),
		remove: operation('team.remove'),
	},
	costs: {
		list: operation('costs.list'),
		create: operation('costs.create'),
		get: operation('costs.get'),
		update: operation('costs.update'),
		delete: operation('costs.delete'),
	},
	linkedArticles: {
		list: operation('linkedArticles.list'),
		link: operation('linkedArticles.link'),
		unlink: operation('linkedArticles.unlink'),
	},
	pendingReasons: { get: operation('pendingReasons.get') },
	stats: {
		listReports: operation('stats.listReports'),
		getOverTime: operation('stats.getOverTime'),
		groupByField: operation('stats.groupByField'),
		groupByAsset: operation('stats.groupByAsset'),
		groupByAssetField: operation('stats.groupByAssetField'),
	},
	users: {
		list: operation('users.list'),
		create: operation('users.create'),
		get: operation('users.get'),
		update: operation('users.update'),
		setActive: operation('users.setActive'),
		delete: operation('users.delete'),
		listUsedItems: operation('users.listUsedItems'),
		listManagedItems: operation('users.listManagedItems'),
	},
	groups: { list: operation('groups.list'), get: operation('groups.get') },
	profiles: { list: operation('profiles.list') },
	assets: {
		search: operation('assets.search'),
		list: operation('assets.list'),
		create: operation('assets.create'),
		get: operation('assets.get'),
		update: operation('assets.update'),
		delete: operation('assets.delete'),
	},
	installations: {
		list: operation('installations.list'),
		add: operation('installations.add'),
		remove: operation('installations.remove'),
	},
	assetDetails: {
		listVolumes: operation('assetDetails.listVolumes'),
		listOperatingSystems: operation('assetDetails.listOperatingSystems'),
		listAntivirus: operation('assetDetails.listAntivirus'),
		listVirtualMachines: operation('assetDetails.listVirtualMachines'),
		listComponents: operation('assetDetails.listComponents'),
	},
	financials: {
		get: operation('financials.get'),
		create: operation('financials.create'),
		update: operation('financials.update'),
		delete: operation('financials.delete'),
	},
	assetContracts: {
		list: operation('assetContracts.list'),
		link: operation('assetContracts.link'),
		unlink: operation('assetContracts.unlink'),
	},
	software: {
		list: operation('software.list'),
		create: operation('software.create'),
		get: operation('software.get'),
		update: operation('software.update'),
		delete: operation('software.delete'),
	},
	softwareVersions: {
		list: operation('softwareVersions.list'),
		create: operation('softwareVersions.create'),
		update: operation('softwareVersions.update'),
		delete: operation('softwareVersions.delete'),
	},
	licenses: {
		list: operation('licenses.list'),
		create: operation('licenses.create'),
		get: operation('licenses.get'),
		update: operation('licenses.update'),
		delete: operation('licenses.delete'),
	},
	contracts: {
		list: operation('contracts.list'),
		create: operation('contracts.create'),
		get: operation('contracts.get'),
		update: operation('contracts.update'),
		delete: operation('contracts.delete'),
	},
	suppliers: {
		list: operation('suppliers.list'),
		create: operation('suppliers.create'),
		get: operation('suppliers.get'),
		update: operation('suppliers.update'),
		delete: operation('suppliers.delete'),
	},
	budgets: {
		list: operation('budgets.list'),
		create: operation('budgets.create'),
		get: operation('budgets.get'),
		update: operation('budgets.update'),
		delete: operation('budgets.delete'),
	},
	domains: {
		list: operation('domains.list'),
		create: operation('domains.create'),
		get: operation('domains.get'),
		update: operation('domains.update'),
		delete: operation('domains.delete'),
	},
	documents: {
		list: operation('documents.list'),
		create: operation('documents.create'),
		get: operation('documents.get'),
		update: operation('documents.update'),
		delete: operation('documents.delete'),
		download: operation('documents.download'),
	},
	certificates: {
		list: operation('certificates.list'),
		create: operation('certificates.create'),
		get: operation('certificates.get'),
		update: operation('certificates.update'),
		delete: operation('certificates.delete'),
	},
	dropdowns: {
		list: operation('dropdowns.list'),
		create: operation('dropdowns.create'),
		get: operation('dropdowns.get'),
		update: operation('dropdowns.update'),
		delete: operation('dropdowns.delete'),
	},
	locations: {
		list: operation('locations.list'),
		create: operation('locations.create'),
		get: operation('locations.get'),
		update: operation('locations.update'),
		delete: operation('locations.delete'),
	},
	itilCategories: {
		list: operation('itilCategories.list'),
		create: operation('itilCategories.create'),
		get: operation('itilCategories.get'),
		update: operation('itilCategories.update'),
		setAssignee: operation('itilCategories.setAssignee'),
		delete: operation('itilCategories.delete'),
	},
	projects: {
		list: operation('projects.list'),
		create: operation('projects.create'),
		get: operation('projects.get'),
		update: operation('projects.update'),
		delete: operation('projects.delete'),
	},
	projectTasks: {
		list: operation('projectTasks.list'),
		create: operation('projectTasks.create'),
		get: operation('projectTasks.get'),
		update: operation('projectTasks.update'),
		delete: operation('projectTasks.delete'),
	},
	projectTeam: {
		list: operation('projectTeam.list'),
		add: operation('projectTeam.add'),
		remove: operation('projectTeam.remove'),
	},
	projectItems: {
		list: operation('projectItems.list'),
		link: operation('projectItems.link'),
		unlink: operation('projectItems.unlink'),
	},
	articles: {
		list: operation('articles.list'),
		create: operation('articles.create'),
		get: operation('articles.get'),
		update: operation('articles.update'),
		setFaq: operation('articles.setFaq'),
		delete: operation('articles.delete'),
	},
	articleComments: {
		list: operation('articleComments.list'),
		create: operation('articleComments.create'),
		get: operation('articleComments.get'),
		update: operation('articleComments.update'),
		delete: operation('articleComments.delete'),
	},
	articleRevisions: {
		list: operation('articleRevisions.list'),
		get: operation('articleRevisions.get'),
	},
	articleCategories: { list: operation('articleCategories.list') },
	notes: {
		list: operation('notes.list'),
		create: operation('notes.create'),
		get: operation('notes.get'),
		update: operation('notes.update'),
		delete: operation('notes.delete'),
	},
	slas: { list: operation('slas.list') },
	trash: {
		restore: operation('trash.restore'),
		purge: operation('trash.purge'),
	},
};
