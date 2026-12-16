import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { ExceptionlessContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		ExceptionlessContext,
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
				`Invalid Exceptionless ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(`Invalid Exceptionless ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}
const identifier = z.string().regex(/^[A-Za-z0-9_-]+$/);

const text = z.string().min(1);

const paging = {
	filter: text.optional(),
	sort: text.optional(),
	page: z.int().positive().optional(),
	limit: z.int().positive().optional(),
};
const history = { ...paging, time: text.optional(), offset: text.optional() };
const eventSearch = {
	...history,
	before: text.optional(),
	after: text.optional(),
};
const org = z.object({
	id: text,
	name: text,
	plan_name: text.nullish(),
	max_events_per_month: z.int().nullish(),
});
const projectInfo = z.object({
	id: text,
	name: text,
	organization_id: text,
	organization_name: text.nullish(),
	event_count: z.int().nullish(),
	stack_count: z.int().nullish(),
	is_configured: z.boolean().nullish(),
});
const stack = z.object({
	id: text,
	project_id: text,
	type: text,
	status: text,
	title: z.string(),
	first_occurrence: text.nullish(),
	last_occurrence: text.nullish(),
	total_occurrences: z.int(),
	fixed_in_version: z.string().nullish(),
	tags: z.array(z.string()).nullish(),
});
const event = z.object({
	id: text,
	project_id: text,
	stack_id: text,
	date: text,
	type: z.string().nullable(),
	source: z.string().nullish(),
	message: z.string().nullish(),
	count: z.int().nullish(),
	value: z.number().nullish(),
	is_first_occurrence: z.boolean().nullish(),
	tags: z.array(z.string()).nullish(),
});

const operations = {
	'projects.list': operation(
		'projects.list',
		'GET',
		'/api/v2/projects',
		z.strictObject({ ...paging }),
		z.array(projectInfo),
		'List accessible projects.',
	),
	'projects.get': operation(
		'projects.get',
		'GET',
		'/api/v2/projects/{id}',
		z.strictObject({ id: identifier }),
		projectInfo,
		'Read one project by ID.',
	),
	'organizations.projects': operation(
		'organizations.projects',
		'GET',
		'/api/v2/organizations/{organizationId}/projects',
		z.strictObject({ organizationId: identifier, ...paging }),
		z.array(projectInfo),
		'Find projects for one organization.',
	),
	'organizations.list': operation(
		'organizations.list',
		'GET',
		'/api/v2/organizations',
		z.strictObject({ filter: text.optional() }),
		z.array(org),
		'List accessible organizations.',
	),
	'organizations.get': operation(
		'organizations.get',
		'GET',
		'/api/v2/organizations/{id}',
		z.strictObject({ id: identifier }),
		org,
		'Read one organization by ID.',
	),
	'stacks.list': operation(
		'stacks.list',
		'GET',
		'/api/v2/stacks',
		z.strictObject({ ...history }),
		z.array(stack),
		'List accessible stacks.',
	),
	'stacks.get': operation(
		'stacks.get',
		'GET',
		'/api/v2/stacks/{id}',
		z.strictObject({ id: identifier, offset: text.optional() }),
		stack,
		'Read one stack by ID.',
	),
	'projects.stacks': operation(
		'projects.stacks',
		'GET',
		'/api/v2/projects/{projectId}/stacks',
		z.strictObject({ projectId: identifier, ...history }),
		z.array(stack),
		'Find stacks for one project.',
	),
	'events.list': operation(
		'events.list',
		'GET',
		'/api/v2/events',
		z.strictObject({ ...eventSearch }),
		z.array(event),
		'List accessible events.',
	),
	'events.get': operation(
		'events.get',
		'GET',
		'/api/v2/events/{id}',
		z.strictObject({
			id: identifier,
			expected_stack_id: identifier.optional(),
			time: text.optional(),
			offset: text.optional(),
		}),
		event,
		'Read one event by ID.',
	),
	'projects.events': operation(
		'projects.events',
		'GET',
		'/api/v2/projects/{projectId}/events',
		z.strictObject({ projectId: identifier, ...eventSearch }),
		z.array(event),
		'Find events for one project.',
	),
	'stacks.events': operation(
		'stacks.events',
		'GET',
		'/api/v2/stacks/{stackId}/events',
		z.strictObject({ stackId: identifier, ...eventSearch }),
		z.array(event),
		'Find events for one stack.',
	),
};
export const exceptionlessEndpoints = {
	projects: {
		list: operations['projects.list'].endpoint,
		get: operations['projects.get'].endpoint,
		stacks: operations['projects.stacks'].endpoint,
		events: operations['projects.events'].endpoint,
	},
	organizations: {
		projects: operations['organizations.projects'].endpoint,
		list: operations['organizations.list'].endpoint,
		get: operations['organizations.get'].endpoint,
	},
	stacks: {
		list: operations['stacks.list'].endpoint,
		get: operations['stacks.get'].endpoint,
		events: operations['stacks.events'].endpoint,
	},
	events: {
		list: operations['events.list'].endpoint,
		get: operations['events.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// Every ID keeps its own field. fromEntries loses this key/value relationship.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Each pair comes from the same operation. fromEntries widens the keys to string.
export const exceptionlessEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// No IDs are filtered or renamed, so restore the per-ID metadata lost by fromEntries.
export const exceptionlessEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const exceptionlessEndpointInputSchemas = project('input');
export const exceptionlessEndpointOutputSchemas = project('output');
