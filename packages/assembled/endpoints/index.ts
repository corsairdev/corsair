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
	encode?: (args: z.output<I>) => object,
) {
	const endpoint: CorsairEndpoint<
		AssembledContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const result = input.safeParse(raw);
		if (!result.success) throw new Error('Invalid Assembled ' + id + ' input');
		const params: Record<string, string> = {};
		// Keep the schema-validated values intact while separating path parameters from the body.
		const fields: Record<string, unknown> = {};
		for (const [field, value] of Object.entries(result.data)) {
			if (path.includes('{' + field + '}')) {
				const part = String(value);
				if (!part || part === '.' || part === '..')
					throw new Error('Invalid Assembled ' + id + ' path');
				params[field] = part;
			} else if (value !== undefined) fields[field] = value;
		}
		const payload = encode
			? encode(result.data)
			: Object.keys(fields).length
				? fields
				: undefined;
		const response = await send(ctx.key, method, path, params, payload);
		const parsed = output.safeParse(response);
		if (!parsed.success)
			throw new Error('Invalid Assembled ' + id + ' response');
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const staffingName = z.string().trim().min(1);
const newStaffingGroups = z
	.array(z.strictObject({ name: staffingName, parent_id: uuid.optional() }))
	.nonempty();
const personFields = z.strictObject({
	first_name: staffingName,
	last_name: staffingName,
	email: z.email(),
	timezone: z
		.string()
		.trim()
		.min(1)
		.refine((zone) => {
			try {
				new Intl.DateTimeFormat('en', { timeZone: zone });
				return true;
			} catch {
				return false;
			}
		}, 'Use an IANA timezone.'),
	role: uuid,
	staffable: z.boolean(),
	imported_id: z.string().optional(),
	channels: z
		.array(z.enum(['phone', 'email', 'chat', 'sms', 'social']))
		.optional(),
	site: uuid.optional(),
	teams: z.array(uuid).optional(),
	queues: z.array(uuid).optional(),
	skills: z.array(uuid).optional(),
});
const personUpdate = personFields
	.partial()
	.extend({ id: uuid, site: uuid.nullable().optional() })
	.refine(
		(input) =>
			Object.entries(input).some(
				([key, value]) => key !== 'id' && value !== undefined,
			),
		'Supply at least one update.',
	);
const scheduleWindow = {
	start_time: z.int(),
	end_time: z.int(),
	schedule_id: z.string().trim().min(1).optional(),
};
const activityCreate = z
	.strictObject({
		...scheduleWindow,
		agent_id: uuid,
		type_id: uuid,
		allow_conflicts: z.boolean(),
		description: z.string().optional(),
	})
	.refine((v) => v.end_time > v.start_time, 'The end must follow the start.');
const activityDeletion = z
	.strictObject({ ...scheduleWindow, agent_ids: z.array(uuid).nonempty() })
	.refine((v) => v.end_time > v.start_time, 'The end must follow the start.');

const operations = {
	'people.create': mutation(
		'people.create',
		'POST',
		'/v0/people',
		personFields,
		person,
		'destructive',
		'Create a person with a role and staffing settings without sending an invitation.',
		(args) => ({ people: [{ ...args, send_invite_email: false }] }),
	),
	'people.update': mutation(
		'people.update',
		'PATCH',
		'/v0/people/{id}',
		personUpdate,
		z.object({ message: z.string(), people: z.array(person) }),
		'destructive',
		'Update a person by ID. A supplied role changes permissions and supplied membership arrays replace their previous values.',
	),
	'people.delete': mutation(
		'people.delete',
		'DELETE',
		'/v0/people/{id}',
		z.strictObject({ id: uuid }),
		z.object({ id: uuid, message: z.string() }),
		'destructive',
		'Soft-delete a person without requesting a hard deletion.',
	),
	'activities.create': mutation(
		'activities.create',
		'POST',
		'/v0/activities',
		activityCreate,
		activity,
		'destructive',
		'Schedule an activity in Unix seconds. Set allow_conflicts to true to preserve overlapping activities.',
	),
	'activities.delete': mutation(
		'activities.delete',
		'DELETE',
		'/v0/activities',
		activityDeletion,
		z.object({ activities: z.record(z.string(), activity) }),
		'destructive',
		'Delete all or parts of schedule activities in a time window for the specified agents.',
	),
	'teams.create': mutation(
		'teams.create',
		'POST',
		'/v0/teams',
		z.strictObject({ teams: newStaffingGroups }),
		z.object({ teams: z.record(z.string(), group) }),
		'write',
		'Create one or more teams with optional parent IDs.',
	),
	'sites.create': mutation(
		'sites.create',
		'POST',
		'/v0/sites',
		z.strictObject({ sites: newStaffingGroups }),
		z.object({ sites: z.record(z.string(), group) }),
		'write',
		'Create one or more sites with optional parent IDs.',
	),
	'queues.create': mutation(
		'queues.create',
		'POST',
		'/v0/queues',
		z.strictObject({ queues: newStaffingGroups }),
		z.object({ queues: z.record(z.string(), group) }),
		'write',
		'Create one or more queues with optional parent IDs. New queues are associated with all enabled channels.',
	),
	'skills.create': mutation(
		'skills.create',
		'POST',
		'/v0/skills',
		z.strictObject({ skills: newStaffingGroups }),
		z.object({ skills: z.record(z.string(), group) }),
		'write',
		'Create one or more skills with optional parent IDs.',
	),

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
	teams: {
		create: operations['teams.create'].endpoint,
		list: operations['teams.list'].endpoint,
	},
	queues: {
		create: operations['queues.create'].endpoint,
		list: operations['queues.list'].endpoint,
	},
	sites: {
		create: operations['sites.create'].endpoint,
		list: operations['sites.list'].endpoint,
	},
	skills: {
		create: operations['skills.create'].endpoint,
		list: operations['skills.list'].endpoint,
	},
	roles: { list: operations['roles.list'].endpoint },
	people: {
		create: operations['people.create'].endpoint,
		update: operations['people.update'].endpoint,
		delete: operations['people.delete'].endpoint,
		list: operations['people.list'].endpoint,
		get: operations['people.get'].endpoint,
	},
	activities: {
		create: operations['activities.create'].endpoint,
		delete: operations['activities.delete'].endpoint,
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
