import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { DixaContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		DixaContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid Dixa ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Dixa ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const id = z.uuid();
const team = z.object({ id: z.string(), name: z.string() });
const member = z.object({ id: z.string(), name: z.string().nullish() });
const agent = z.object({
	id: z.string(),
	displayName: z.string(),
	createdAt: z.string(),
	roles: z.array(z.string()).nullish(),
});
const presence = z.object({
	userId: z.string(),
	requestTime: z.string(),
	lastSeen: z.string().nullish(),
	presenceStatus: z.string().nullish(),
	connectionStatus: z.string(),
	activeChannels: z.array(z.string()).nullish(),
});
const queue = z.object({
	id: z.string(),
	name: z.string(),
	isDefault: z.boolean(),
	organizationId: z.string(),
	slaCalculationMethod: z.string(),
	offeringAlgorithm: z.string().nullish(),
	memberListType: z.string().nullish(),
	priority: z.int().nullish(),
	offerTimeout: z.int().nullish(),
	isRestricted: z.boolean().nullish(),
});
const page = {
	pageLimit: z.int().positive().optional(),
	pageKey: z.string().min(1).optional(),
};
const meta = z
	.object({ next: z.string().nullish(), previous: z.string().nullish() })
	.nullish();

function mutation<
	// Each operation supplies its own Zod schema, so field types vary by operation.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'POST' | 'PUT' | 'PATCH' | 'DELETE',
	path: string,
	input: I,
	output: O,
	riskLevel: 'write' | 'destructive',
	description: string,
) {
	const endpoint: CorsairEndpoint<
		DixaContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const result = input.safeParse(raw);
		if (!result.success) throw new Error('Invalid Dixa ' + id + ' input');
		const params: Record<string, string> = {};
		// Keep the schema-validated values intact while separating path parameters from the body.
		const fields: Record<string, unknown> = {};
		for (const [field, value] of Object.entries(result.data)) {
			if (path.includes('{' + field + '}')) {
				const part = String(value);
				if (!part || part === '.' || part === '..')
					throw new Error('Invalid Dixa ' + id + ' path');
				params[field] = part;
			} else if (value !== undefined) fields[field] = value;
		}
		const payload = Object.keys(fields).length ? fields : undefined;
		const response = await send(ctx.key, method, path, params, payload);
		const parsed = output.safeParse(response);
		if (!parsed.success) throw new Error('Invalid Dixa ' + id + ' response');
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const label = z.string().trim().min(1);
const agentFields = {
	displayName: label,
	firstName: label.optional(),
	lastName: label.optional(),
};
const agentResult = z.object({ data: agent });
const members = z
	.array(id)
	.min(1)
	.refine((ids) => new Set(ids).size === ids.length);
const teamAssignment = z.strictObject({ teamId: id, agentIds: members });
const queueAssignment = z.strictObject({ queueId: id, agentIds: members });
const queueFields = z.strictObject({
	name: label,
	callFunctionality: z.boolean(),
	isDefault: z.literal(false),
	isDoNotOfferEnabled: z.boolean(),
});
const queueChanges = z.object({
	data: z.array(
		z.union([
			z.object({ data: id }),
			z.object({
				error: z.object({
					id: z.string().min(1),
					_type: z.string().min(1),
					type: z.string().optional(),
				}),
			}),
		]),
	),
});

const operations = {
	'agents.create': mutation(
		'agents.create',
		'POST',
		'/v1/agents',
		z.strictObject({ ...agentFields, email: z.email() }),
		agentResult,
		'destructive',
		'Create an agent with access to the organization.',
	),
	'agents.update': mutation(
		'agents.update',
		'PATCH',
		'/v1/agents/{agentId}',
		z
			.strictObject(agentFields)
			.partial()
			.extend({ agentId: id })
			.refine(
				(v) =>
					v.displayName !== undefined ||
					v.firstName !== undefined ||
					v.lastName !== undefined,
			),
		agentResult,
		'write',
		'Change the name of an agent or admin.',
	),
	'agents.downgrade': mutation(
		'agents.downgrade',
		'DELETE',
		'/v1/agents/{agentId}',
		z.strictObject({ agentId: id }),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Downgrade an agent or admin to an end user.',
	),
	'teams.create': mutation(
		'teams.create',
		'POST',
		'/v1/teams',
		z.strictObject({ name: label }),
		z.object({ data: team }),
		'write',
		'Create a team.',
	),
	'teams.delete': mutation(
		'teams.delete',
		'DELETE',
		'/v1/teams/{teamId}',
		z.strictObject({ teamId: id }),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Delete a team.',
	),
	'teams.addAgents': mutation(
		'teams.addAgents',
		'PATCH',
		'/v1/teams/{teamId}/agents',
		teamAssignment,
		z.object({ status: z.literal(200) }),
		'write',
		'Add agents to a team.',
	),
	'teams.removeAgents': mutation(
		'teams.removeAgents',
		'DELETE',
		'/v1/teams/{teamId}/agents',
		teamAssignment,
		z.object({ status: z.literal(204) }),
		'destructive',
		'Remove agents from a team.',
	),
	'queues.create': mutation(
		'queues.create',
		'POST',
		'/v1/queues',
		z.strictObject({ request: queueFields }),
		z.object({ data: queue }),
		'write',
		'Create a non-default queue.',
	),
	'queues.addMembers': mutation(
		'queues.addMembers',
		'PATCH',
		'/v1/queues/{queueId}/members',
		queueAssignment,
		queueChanges,
		'write',
		'Add agents to a queue and inspect individual outcomes.',
	),
	'queues.removeMembers': mutation(
		'queues.removeMembers',
		'DELETE',
		'/v1/queues/{queueId}/members',
		queueAssignment,
		z.object({ status: z.literal(204) }),
		'destructive',
		'Remove agents from a queue.',
	),

	'teams.list': operation(
		'teams.list',
		'GET',
		'/v1/teams',
		z.strictObject({}),
		z.object({ data: z.array(team) }),
		'List all support teams.',
	),
	'teams.get': operation(
		'teams.get',
		'GET',
		'/v1/teams/{teamId}',
		z.strictObject({ teamId: id }),
		z.object({ data: team }),
		'Look up a team by ID.',
	),
	'teams.members': operation(
		'teams.members',
		'GET',
		'/v1/teams/{teamId}/agents',
		z.strictObject({ teamId: id }),
		z.object({ data: z.array(member) }),
		'List agents and administrators on the team.',
	),
	'teams.presence': operation(
		'teams.presence',
		'GET',
		'/v1/teams/{teamId}/presence',
		z.strictObject({ teamId: id, ...page }),
		z.object({ data: z.array(presence), meta }),
		'Check team availability and active channels by page.',
	),
	'agents.list': operation(
		'agents.list',
		'GET',
		'/v1/agents',
		z.strictObject({ ...page }),
		z.object({ data: z.array(agent), meta }),
		'List agents and their roles by page.',
	),
	'agents.get': operation(
		'agents.get',
		'GET',
		'/v1/agents/{agentId}',
		z.strictObject({ agentId: id }),
		z.object({ data: agent }),
		'Read an agent profile without contact details.',
	),
	'agents.teams': operation(
		'agents.teams',
		'GET',
		'/v1/agents/{agentId}/teams',
		z.strictObject({ agentId: id }),
		z.object({ data: z.array(z.object({ id: z.string() })) }),
		'Find the teams an agent belongs to.',
	),
	'agents.presence': operation(
		'agents.presence',
		'GET',
		'/v1/agents/{agentId}/presence',
		z.strictObject({ agentId: id }),
		z.object({ data: presence }),
		'Check one agent\u2019s current connection and active channels.',
	),
	'queues.list': operation(
		'queues.list',
		'GET',
		'/v1/queues',
		z.strictObject({}),
		z.object({ data: z.array(queue) }),
		'List support queues and routing priorities.',
	),
	'queues.get': operation(
		'queues.get',
		'GET',
		'/v1/queues/{queueId}',
		z.strictObject({ queueId: id }),
		z.object({ data: queue }),
		'Read a queue\u2019s routing settings.',
	),
	'queues.members': operation(
		'queues.members',
		'GET',
		'/v1/queues/{queueId}/members',
		z.strictObject({ queueId: id }),
		z.object({
			data: z.array(
				z.object({ agentId: z.string(), priority: z.int().nullish() }),
			),
		}),
		'List agents assigned to a queue with their priorities.',
	),
	'hours.list': operation(
		'hours.list',
		'GET',
		'/v1/business-hours/schedules',
		z.strictObject({}),
		z.object({ data: z.object({ schedules: z.array(team).nullish() }) }),
		'List the organization\u2019s business hours schedules.',
	),
	'hours.status': operation(
		'hours.status',
		'GET',
		'/v1/business-hours/schedules/{scheduleId}/status',
		z.strictObject({
			scheduleId: id,
			timestamp: z.iso.datetime({ offset: true }).optional(),
		}),
		z.object({
			data: z.object({
				isOpen: z.boolean(),
				timestamp: z.string(),
				opensAt: z.string().nullish(),
				closesAt: z.string().nullish(),
			}),
		}),
		'Check whether support is open now or at a specified timestamp.',
	),
};
export const dixaEndpoints = {
	teams: {
		create: operations['teams.create'].endpoint,
		delete: operations['teams.delete'].endpoint,
		addAgents: operations['teams.addAgents'].endpoint,
		removeAgents: operations['teams.removeAgents'].endpoint,
		list: operations['teams.list'].endpoint,
		get: operations['teams.get'].endpoint,
		members: operations['teams.members'].endpoint,
		presence: operations['teams.presence'].endpoint,
	},
	agents: {
		create: operations['agents.create'].endpoint,
		update: operations['agents.update'].endpoint,
		downgrade: operations['agents.downgrade'].endpoint,
		list: operations['agents.list'].endpoint,
		get: operations['agents.get'].endpoint,
		teams: operations['agents.teams'].endpoint,
		presence: operations['agents.presence'].endpoint,
	},
	queues: {
		create: operations['queues.create'].endpoint,
		addMembers: operations['queues.addMembers'].endpoint,
		removeMembers: operations['queues.removeMembers'].endpoint,
		list: operations['queues.list'].endpoint,
		get: operations['queues.get'].endpoint,
		members: operations['queues.members'].endpoint,
	},
	hours: {
		list: operations['hours.list'].endpoint,
		status: operations['hours.status'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const dixaEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const dixaEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const dixaEndpointInputSchemas = project('input');
export const dixaEndpointOutputSchemas = project('output');
