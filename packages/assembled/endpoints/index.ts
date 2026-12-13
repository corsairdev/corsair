import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { AssembledContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		AssembledContext,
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
				`Invalid Assembled ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Assembled ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const uuid = z.uuid();
const group = z.object({
	id: z.string(),
	name: z.string(),
	parent_id: z.string().nullish(),
	created_at: z.int().nullish(),
	updated_at: z.int().nullish(),
});
const person = z.object({
	id: z.string(),
	agent_id: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	roles: z.array(z.string()).nullish(),
	agent_role: z.string().nullish(),
	site: z.string().nullish(),
	teams: z.array(z.string()).nullish(),
	queues: z.array(z.string()).nullish(),
	skills: z.array(z.string()).nullish(),
	channels: z.array(z.string()).nullish(),
	staffable: z.boolean().nullish(),
	deleted: z.boolean().nullish(),
	start_date: z.int().nullish(),
	end_date: z.int().nullish(),
});
const activity = z.object({
	id: z.string(),
	id_with_timestamps: z.string().nullish(),
	agent_id: z.string(),
	type_id: z.string(),
	start_time: z.int(),
	end_time: z.int(),
	created_at: z.int().nullish(),
	updated_at: z.int().nullish(),
});
const activityType = z.object({
	id: z.string(),
	name: z.string(),
	short_name: z.string().nullish(),
	value: z.string().nullish(),
	channels: z.array(z.string()).nullish(),
	productive: z.boolean().nullish(),
	timeoff: z.boolean().nullish(),
});
const interval = z
	.strictObject({
		start_time: z.int(),
		end_time: z.int(),
		schedule_id: uuid.optional(),
		team: uuid.optional(),
		channel: z.string().trim().min(1).optional(),
	})
	.refine(
		({ start_time, end_time }) =>
			end_time > start_time && end_time - start_time <= 62 * 86400,
		{ message: 'Choose a positive interval of at most 62 days.' },
	);

const operations = {
	'teams.list': operation(
		'teams.list',
		'GET',
		'/v0/teams',
		z.strictObject({}),
		z.object({ teams: z.record(z.string(), group) }),
		'Look up team names and parent teams.',
	),
	'queues.list': operation(
		'queues.list',
		'GET',
		'/v0/queues',
		z.strictObject({}),
		z.object({ queues: z.record(z.string(), group) }),
		'List the queues used to route support work.',
	),
	'sites.list': operation(
		'sites.list',
		'GET',
		'/v0/sites',
		z.strictObject({}),
		z.object({ sites: z.record(z.string(), group) }),
		'List the sites used to group staff.',
	),
	'skills.list': operation(
		'skills.list',
		'GET',
		'/v0/skills',
		z.strictObject({}),
		z.object({ skills: z.record(z.string(), group) }),
		'Look up the names and IDs of staffing skills.',
	),
	'roles.list': operation(
		'roles.list',
		'GET',
		'/v0/roles',
		z.strictObject({}),
		z.object({
			roles: z.record(
				z.string(),
				z.object({
					id: z.string(),
					name: z.string(),
					description: z.string().nullish(),
				}),
			),
		}),
		'List workforce roles and descriptions.',
	),
	'people.list': operation(
		'people.list',
		'GET',
		'/v0/people',
		z.strictObject({
			team: uuid.optional(),
			site: uuid.optional(),
			queue: uuid.optional(),
			skill: uuid.optional(),
			role: uuid.optional(),
			include_deleted: z.boolean().optional(),
			limit: z.int().min(1).max(500).optional(),
			offset: z.int().min(0).optional(),
		}),
		z.object({
			people: z.record(z.string(), person),
			total: z.int().nullish(),
			limit: z.int().nullish(),
			offset: z.int().nullish(),
		}),
		'Find people by team, skill, site, role or queue.',
	),
	'people.get': operation(
		'people.get',
		'GET',
		'/v0/people/{id}',
		z.strictObject({ id: uuid }),
		person,
		'Read an individual\u2019s staffing status and group memberships.',
	),
	'activities.types': operation(
		'activities.types',
		'GET',
		'/v0/activity_types',
		z.strictObject({}),
		z.object({ activity_types: z.record(z.string(), activityType) }),
		'List activity types and their productive time flags.',
	),
	'activities.list': operation(
		'activities.list',
		'GET',
		'/v0/activities',
		interval,
		z.object({ activities: z.record(z.string(), activity) }),
		'Read effective schedule activities in a window of up to 62 days.',
	),
};
export const assembledEndpoints = {
	teams: { list: operations['teams.list'].endpoint },
	queues: { list: operations['queues.list'].endpoint },
	sites: { list: operations['sites.list'].endpoint },
	skills: { list: operations['skills.list'].endpoint },
	roles: { list: operations['roles.list'].endpoint },
	people: {
		list: operations['people.list'].endpoint,
		get: operations['people.get'].endpoint,
	},
	activities: {
		types: operations['activities.types'].endpoint,
		list: operations['activities.list'].endpoint,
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
export const assembledEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const assembledEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const assembledEndpointInputSchemas = project('input');
export const assembledEndpointOutputSchemas = project('output');
