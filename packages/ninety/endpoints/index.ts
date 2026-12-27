import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { NinetyContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	ninetyEndpointInputSchemas as inputs,
	ninetyEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<NinetyContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Ninety ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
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
					? `Ninety ${id} answered in a shape this operation does not know, at ${where}.`
					: `Ninety accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	issues: {
		list: operation('issues.list'),
		listCompany: operation('issues.listCompany'),
		listPriorities: operation('issues.listPriorities'),
		get: operation('issues.get'),
		update: operation('issues.update'),
		moveToTeam: operation('issues.moveToTeam'),
		delete: operation('issues.delete'),
		create: operation('issues.create'),
		addComment: operation('issues.addComment'),
		link: operation('issues.link'),
		unlink: operation('issues.unlink'),
	},
	todos: {
		create: operation('todos.create'),
		list: operation('todos.list'),
		listCompany: operation('todos.listCompany'),
		get: operation('todos.get'),
		update: operation('todos.update'),
		moveToTeam: operation('todos.moveToTeam'),
		delete: operation('todos.delete'),
		addComment: operation('todos.addComment'),
		link: operation('todos.link'),
		unlink: operation('todos.unlink'),
	},
	teams: {
		list: operation('teams.list'),
		listAvailable: operation('teams.listAvailable'),
		getVision: operation('teams.getVision'),
	},
	scores: {
		getScorecard: operation('scores.getScorecard'),
		get: operation('scores.get'),
		update: operation('scores.update'),
		delete: operation('scores.delete'),
		enterMany: operation('scores.enterMany'),
		create: operation('scores.create'),
		deleteNote: operation('scores.deleteNote'),
	},
	kpis: {
		listGroups: operation('kpis.listGroups'),
		listCompany: operation('kpis.listCompany'),
		list: operation('kpis.list'),
	},
	rocks: {
		list: operation('rocks.list'),
		listCompany: operation('rocks.listCompany'),
		get: operation('rocks.get'),
		update: operation('rocks.update'),
		moveToTeam: operation('rocks.moveToTeam'),
		setTeams: operation('rocks.setTeams'),
		delete: operation('rocks.delete'),
		listMilestones: operation('rocks.listMilestones'),
		create: operation('rocks.create'),
		link: operation('rocks.link'),
		unlink: operation('rocks.unlink'),
	},
	milestones: {
		listCompany: operation('milestones.listCompany'),
		get: operation('milestones.get'),
		update: operation('milestones.update'),
		create: operation('milestones.create'),
	},
	users: {
		list: operation('users.list'),
		listForTeam: operation('users.listForTeam'),
		get: operation('users.get'),
	},
	meetings: {
		getNext: operation('meetings.getNext'),
		list: operation('meetings.list'),
		listCompany: operation('meetings.listCompany'),
		get: operation('meetings.get'),
	},
	orgChart: {
		get: operation('orgChart.get'),
		listSeats: operation('orgChart.listSeats'),
		listHolders: operation('orgChart.listHolders'),
	},
	headlines: {
		list: operation('headlines.list'),
		create: operation('headlines.create'),
		listCompany: operation('headlines.listCompany'),
	},
	reviews: { listCompany: operation('reviews.listCompany') },
};
