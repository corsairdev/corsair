import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { LangflowContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	langflowEndpointInputSchemas as inputs,
	langflowEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<LangflowContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Langflow ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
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
					? `Langflow ${id} answered in a shape this operation does not know, at ${where}.`
					: `Langflow accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	connections: {
		list: operation('connections.list'),
		checkHealth: operation('connections.checkHealth'),
		delete: operation('connections.delete'),
	},
	server: { getVersion: operation('server.getVersion') },
	flows: {
		list: operation('flows.list'),
		create: operation('flows.create'),
		get: operation('flows.get'),
		update: operation('flows.update'),
		updateComponent: operation('flows.updateComponent'),
		setAccess: operation('flows.setAccess'),
		setMcp: operation('flows.setMcp'),
		delete: operation('flows.delete'),
		export: operation('flows.export'),
		listBuilds: operation('flows.listBuilds'),
		deleteBuilds: operation('flows.deleteBuilds'),
		listTransactions: operation('flows.listTransactions'),
	},
	users: {
		list: operation('users.list'),
		create: operation('users.create'),
		get: operation('users.get'),
		update: operation('users.update'),
		setSuperuser: operation('users.setSuperuser'),
		delete: operation('users.delete'),
	},
	account: { get: operation('account.get') },
	sessions: {
		list: operation('sessions.list'),
		rename: operation('sessions.rename'),
		delete: operation('sessions.delete'),
	},
	messages: {
		list: operation('messages.list'),
		delete: operation('messages.delete'),
		update: operation('messages.update'),
	},
	traces: {
		list: operation('traces.list'),
		deleteAll: operation('traces.deleteAll'),
		get: operation('traces.get'),
		delete: operation('traces.delete'),
	},
	projects: {
		list: operation('projects.list'),
		create: operation('projects.create'),
		get: operation('projects.get'),
		update: operation('projects.update'),
		delete: operation('projects.delete'),
		export: operation('projects.export'),
		import: operation('projects.import'),
	},
	triggers: {
		list: operation('triggers.list'),
		createSchedule: operation('triggers.createSchedule'),
		get: operation('triggers.get'),
		updateSchedule: operation('triggers.updateSchedule'),
		delete: operation('triggers.delete'),
		enable: operation('triggers.enable'),
		disable: operation('triggers.disable'),
		listEvents: operation('triggers.listEvents'),
		replay: operation('triggers.replay'),
		test: operation('triggers.test'),
	},
	datasets: {
		list: operation('datasets.list'),
		create: operation('datasets.create'),
		get: operation('datasets.get'),
		update: operation('datasets.update'),
		delete: operation('datasets.delete'),
		duplicate: operation('datasets.duplicate'),
		listItems: operation('datasets.listItems'),
		addItems: operation('datasets.addItems'),
		updateItem: operation('datasets.updateItem'),
		deleteItems: operation('datasets.deleteItems'),
		previewImport: operation('datasets.previewImport'),
		importCsv: operation('datasets.importCsv'),
		exportCsv: operation('datasets.exportCsv'),
	},
	evaluations: {
		list: operation('evaluations.list'),
		create: operation('evaluations.create'),
		check: operation('evaluations.check'),
		estimate: operation('evaluations.estimate'),
		get: operation('evaluations.get'),
		update: operation('evaluations.update'),
		delete: operation('evaluations.delete'),
		start: operation('evaluations.start'),
	},
	evaluationRuns: {
		list: operation('evaluationRuns.list'),
		get: operation('evaluationRuns.get'),
		cancel: operation('evaluationRuns.cancel'),
		listResults: operation('evaluationRuns.listResults'),
		exportCsv: operation('evaluationRuns.exportCsv'),
	},
	files: {
		list: operation('files.list'),
		upload: operation('files.upload'),
		download: operation('files.download'),
		rename: operation('files.rename'),
		delete: operation('files.delete'),
	},
	runs: {
		get: operation('runs.get'),
		run: operation('runs.run'),
		start: operation('runs.start'),
		stop: operation('runs.stop'),
		listPending: operation('runs.listPending'),
		resume: operation('runs.resume'),
	},
};
