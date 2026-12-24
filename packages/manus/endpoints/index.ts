import type { CorsairEndpoint, EndpointJob } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { ManusContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	manusEndpointInputSchemas as inputs,
	manusEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ManusContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Manus ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				routes[id].riskLevel === 'read'
					? `Manus ${id} answered in a shape this operation does not know, at ${place}.`
					: `Manus accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

/** How to follow what the agent does after tasks.create answers. */
const job: EndpointJob = {
	idPath: 'task_id',
	status: {
		op: 'tasks.get',
		idArg: 'task_id',
		statusPath: 'task.status',
		// A task that is waiting has not finished: it goes on after an answer.
		done: ['stopped'],
		failed: ['error', 'deleted'],
	},
	cancel: { op: 'tasks.stop', idArg: 'task_id' },
};

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{
				description,
				riskLevel,
				...(irreversible && { irreversible }),
				...(id === 'tasks.create' && { job }),
			},
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	agents: {
		get: operation('agents.get'),
		list: operation('agents.list'),
		update: operation('agents.update'),
	},
	artifacts: { list: operation('artifacts.list') },
	browsers: { listOnline: operation('browsers.listOnline') },
	connectors: { list: operation('connectors.list') },
	devices: { list: operation('devices.list') },
	files: {
		delete: operation('files.delete'),
		get: operation('files.get'),
		upload: operation('files.upload'),
	},
	projects: {
		addFile: operation('projects.addFile'),
		create: operation('projects.create'),
		removeFile: operation('projects.removeFile'),
		get: operation('projects.get'),
		list: operation('projects.list'),
		listFiles: operation('projects.listFiles'),
		update: operation('projects.update'),
		setDefaults: operation('projects.setDefaults'),
	},
	skills: {
		get: operation('skills.get'),
		list: operation('skills.list'),
		upload: operation('skills.upload'),
	},
	tasks: {
		confirmAction: operation('tasks.confirmAction'),
		create: operation('tasks.create'),
		delete: operation('tasks.delete'),
		get: operation('tasks.get'),
		list: operation('tasks.list'),
		listMessages: operation('tasks.listMessages'),
		sendMessage: operation('tasks.sendMessage'),
		stop: operation('tasks.stop'),
		update: operation('tasks.update'),
		setVisibility: operation('tasks.setVisibility'),
	},
	usage: {
		getCredits: operation('usage.getCredits'),
		list: operation('usage.list'),
		listTeamMembers: operation('usage.listTeamMembers'),
		listTeamDays: operation('usage.listTeamDays'),
	},
	account: { getUser: operation('account.getUser') },
	webhooks: {
		create: operation('webhooks.create'),
		delete: operation('webhooks.delete'),
		list: operation('webhooks.list'),
		getPublicKey: operation('webhooks.getPublicKey'),
	},
	websites: {
		listCheckpoints: operation('websites.listCheckpoints'),
		publish: operation('websites.publish'),
		getStatus: operation('websites.getStatus'),
		update: operation('websites.update'),
	},
};
