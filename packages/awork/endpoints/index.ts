import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { AworkContext } from '../index';
import type { Raw, Route } from '../transport';
import { fieldsOf, notSent } from '../transport';
import { routes } from './routes';
import {
	aworkEndpointInputSchemas as inputs,
	aworkEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Where in a value something is wrong. A name that is not in the schema can be personal, so it is not repeated. */
const place = (path: readonly PropertyKey[] | undefined, schema: z.ZodType) => {
	const known = fieldsOf(schema);
	return path
		?.map((key) =>
			typeof key === 'number' || known.has(String(key)) ? key : '[name]',
		)
		.join('.');
};

/** Nothing, or an object or a list with nothing in it. */
const done = (raw: Raw) =>
	typeof raw === 'object' && Object.keys(raw ?? {}).length === 0;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<AworkContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const fields = Object.keys(Object(inputs[id].def).shape ?? {});
			const why =
				issue?.code !== 'unrecognized_keys'
					? (issue?.message ?? 'not accepted')
					: issue.path.length || !fields.length
						? 'it has a field this operation does not know'
						: `it has a field this operation does not know. The fields are ${fields.join(', ')}`;
			throw notSent(
				`Invalid awork ${id} input at ${place(issue?.path, inputs[id]) || 'request'}: ${why}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const call = (key: string) =>
			send(key, id, input.data as Record<string, Raw>);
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
		// Nothing has to come back from this change. Anything but nothing or the
		// reply that is known to mean "done" could be a refusal.
		if (!output.success && empty && riskLevel !== 'read' && done(raw))
			return null as Output<K>;
		if (!output.success) {
			const at =
				place(output.error.issues[0]?.path, outputs[id]) || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `awork ${id} answered in a shape this operation does not know, at ${at}.`
					: `awork accepted ${id}, but its reply has a shape this operation does not know, at ${at}. Check the outcome before retrying.`,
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
		me: operation('users.me'),
		list: operation('users.list'),
		get: operation('users.get'),
		getWorkload: operation('users.getWorkload'),
	},
	teams: { list: operation('teams.list') },
	absences: { list: operation('absences.list') },
	projects: {
		list: operation('projects.list'),
		create: operation('projects.create'),
		createFromTemplate: operation('projects.createFromTemplate'),
		get: operation('projects.get'),
		update: operation('projects.update'),
		setStatus: operation('projects.setStatus'),
		delete: operation('projects.delete'),
		listStatuses: operation('projects.listStatuses'),
		listTaskStatuses: operation('projects.listTaskStatuses'),
		listMembers: operation('projects.listMembers'),
		addMember: operation('projects.addMember'),
		updateMember: operation('projects.updateMember'),
		removeMember: operation('projects.removeMember'),
		listTags: operation('projects.listTags'),
		addTags: operation('projects.addTags'),
		removeTags: operation('projects.removeTags'),
		setCustomFields: operation('projects.setCustomFields'),
		listComments: operation('projects.listComments'),
		addComment: operation('projects.addComment'),
		updateComment: operation('projects.updateComment'),
		deleteComment: operation('projects.deleteComment'),
		listFiles: operation('projects.listFiles'),
		uploadFile: operation('projects.uploadFile'),
		deleteFile: operation('projects.deleteFile'),
	},
	projectTypes: { list: operation('projectTypes.list') },
	projectRoles: { list: operation('projectRoles.list') },
	projectTemplates: { list: operation('projectTemplates.list') },
	typesOfWork: { list: operation('typesOfWork.list') },
	customFields: { list: operation('customFields.list') },
	milestones: {
		list: operation('milestones.list'),
		create: operation('milestones.create'),
		update: operation('milestones.update'),
		delete: operation('milestones.delete'),
	},
	taskLists: {
		list: operation('taskLists.list'),
		create: operation('taskLists.create'),
		get: operation('taskLists.get'),
		update: operation('taskLists.update'),
		archive: operation('taskLists.archive'),
		restore: operation('taskLists.restore'),
		delete: operation('taskLists.delete'),
		addTasks: operation('taskLists.addTasks'),
		removeTasks: operation('taskLists.removeTasks'),
	},
	tasks: {
		list: operation('tasks.list'),
		listByProject: operation('tasks.listByProject'),
		listByUser: operation('tasks.listByUser'),
		listPrivate: operation('tasks.listPrivate'),
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		getByKey: operation('tasks.getByKey'),
		create: operation('tasks.create'),
		copy: operation('tasks.copy'),
		delete: operation('tasks.delete'),
		setStatus: operation('tasks.setStatus'),
		setAssignees: operation('tasks.setAssignees'),
		listTags: operation('tasks.listTags'),
		addTags: operation('tasks.addTags'),
		removeTags: operation('tasks.removeTags'),
		setCustomFields: operation('tasks.setCustomFields'),
		listChecklist: operation('tasks.listChecklist'),
		addChecklistItem: operation('tasks.addChecklistItem'),
		updateChecklistItem: operation('tasks.updateChecklistItem'),
		deleteChecklistItem: operation('tasks.deleteChecklistItem'),
		listDependencies: operation('tasks.listDependencies'),
		addDependency: operation('tasks.addDependency'),
		removeDependency: operation('tasks.removeDependency'),
		listComments: operation('tasks.listComments'),
		addComment: operation('tasks.addComment'),
		updateComment: operation('tasks.updateComment'),
		deleteComment: operation('tasks.deleteComment'),
		listFiles: operation('tasks.listFiles'),
		uploadFile: operation('tasks.uploadFile'),
		deleteFile: operation('tasks.deleteFile'),
	},
	files: {
		download: operation('files.download'),
		getPdf: operation('files.getPdf'),
	},
	timeEntries: {
		list: operation('timeEntries.list'),
		create: operation('timeEntries.create'),
		get: operation('timeEntries.get'),
		update: operation('timeEntries.update'),
		delete: operation('timeEntries.delete'),
		setBilled: operation('timeEntries.setBilled'),
		setBillable: operation('timeEntries.setBillable'),
	},
	timer: {
		getLast: operation('timer.getLast'),
		start: operation('timer.start'),
		stop: operation('timer.stop'),
		pause: operation('timer.pause'),
		resume: operation('timer.resume'),
	},
	companies: {
		list: operation('companies.list'),
		create: operation('companies.create'),
		get: operation('companies.get'),
		update: operation('companies.update'),
		delete: operation('companies.delete'),
		listContacts: operation('companies.listContacts'),
		addContact: operation('companies.addContact'),
		updateContact: operation('companies.updateContact'),
		deleteContact: operation('companies.deleteContact'),
	},
	search: { all: operation('search.all') },
};
