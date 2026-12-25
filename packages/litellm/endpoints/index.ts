import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { LitellmContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	litellmEndpointInputSchemas as inputs,
	litellmEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<LitellmContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid LiteLLM ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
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
					? `LiteLLM ${id} answered in a shape this operation does not know, at ${where}.`
					: `LiteLLM accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	models: {
		list: operation('models.list'),
		listDeployments: operation('models.listDeployments'),
		listDeprecations: operation('models.listDeprecations'),
		getGroups: operation('models.getGroups'),
		update: operation('models.update'),
		block: operation('models.block'),
		unblock: operation('models.unblock'),
		delete: operation('models.delete'),
		create: operation('models.create'),
	},
	credentials: {
		list: operation('credentials.list'),
		delete: operation('credentials.delete'),
	},
	health: {
		listChecks: operation('health.listChecks'),
		listLatest: operation('health.listLatest'),
	},
	keys: {
		create: operation('keys.create'),
		createServiceAccount: operation('keys.createServiceAccount'),
		update: operation('keys.update'),
		delete: operation('keys.delete'),
		get: operation('keys.get'),
		resetSpend: operation('keys.resetSpend'),
		list: operation('keys.list'),
		block: operation('keys.block'),
		unblock: operation('keys.unblock'),
	},
	users: {
		create: operation('users.create'),
		get: operation('users.get'),
		update: operation('users.update'),
		setRole: operation('users.setRole'),
		list: operation('users.list'),
		delete: operation('users.delete'),
	},
	spend: {
		getDaily: operation('spend.getDaily'),
		getTotal: operation('spend.getTotal'),
		getDailyByTeam: operation('spend.getDailyByTeam'),
		getTeamByUser: operation('spend.getTeamByUser'),
		getDailyByCustomer: operation('spend.getDailyByCustomer'),
		listRequests: operation('spend.listRequests'),
		getDailyByTag: operation('spend.getDailyByTag'),
		estimate: operation('spend.estimate'),
	},
	teams: {
		create: operation('teams.create'),
		update: operation('teams.update'),
		addMembers: operation('teams.addMembers'),
		removeMember: operation('teams.removeMember'),
		updateMember: operation('teams.updateMember'),
		delete: operation('teams.delete'),
		get: operation('teams.get'),
		block: operation('teams.block'),
		unblock: operation('teams.unblock'),
		list: operation('teams.list'),
		addModels: operation('teams.addModels'),
		removeModels: operation('teams.removeModels'),
		listMembers: operation('teams.listMembers'),
	},
	customers: {
		block: operation('customers.block'),
		create: operation('customers.create'),
		get: operation('customers.get'),
		update: operation('customers.update'),
		unblock: operation('customers.unblock'),
		delete: operation('customers.delete'),
		list: operation('customers.list'),
	},
	budgets: {
		list: operation('budgets.list'),
		create: operation('budgets.create'),
		update: operation('budgets.update'),
		get: operation('budgets.get'),
		delete: operation('budgets.delete'),
	},
	tags: {
		create: operation('tags.create'),
		update: operation('tags.update'),
		get: operation('tags.get'),
		list: operation('tags.list'),
		delete: operation('tags.delete'),
	},
	fallbacks: {
		set: operation('fallbacks.set'),
		get: operation('fallbacks.get'),
		delete: operation('fallbacks.delete'),
	},
	guardrails: {
		createFilter: operation('guardrails.createFilter'),
		test: operation('guardrails.test'),
		getUsage: operation('guardrails.getUsage'),
		get: operation('guardrails.get'),
		update: operation('guardrails.update'),
		setFilterRules: operation('guardrails.setFilterRules'),
		delete: operation('guardrails.delete'),
		list: operation('guardrails.list'),
	},
	policies: { list: operation('policies.list') },
	prompts: {
		create: operation('prompts.create'),
		list: operation('prompts.list'),
		get: operation('prompts.get'),
		getVersion: operation('prompts.getVersion'),
		update: operation('prompts.update'),
		delete: operation('prompts.delete'),
		listVersions: operation('prompts.listVersions'),
	},
	accessGroups: {
		list: operation('accessGroups.list'),
		create: operation('accessGroups.create'),
		get: operation('accessGroups.get'),
		update: operation('accessGroups.update'),
		delete: operation('accessGroups.delete'),
	},
};
