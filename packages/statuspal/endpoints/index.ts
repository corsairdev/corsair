import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestFields } from '../client';
import { send } from '../client';
import type { StatusPalContext } from '../index';

function operation<I extends z.ZodType<RequestFields>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		StatusPalContext,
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
				`Invalid StatusPal ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid StatusPal ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}
const identifier = z.string().regex(/^[A-Za-z0-9_-]+$/);

const text = z.string().min(1);

const paging = {
	page: z.int().positive().optional(),
	per_page: z.int().min(1).max(100).optional(),
};
const meta = z
	.object({
		current_page: z.int(),
		per_page: z.int(),
		total_count: z.int(),
		total_pages: z.int(),
	})
	.optional();
const page = z.object({
	id: text,
	name: text,
	subdomain: text,
	current_status: z.string().nullish(),
	timezone: z.string().nullish(),
	website_url: z.string().nullish(),
});
const resource = z.object({ id: text, slug: text, name: text });
const service = resource.extend({
	status: text,
	scope: z.string().nullish(),
	group: z.string().nullish(),
	description: z.string().nullish(),
	private: z.boolean().nullish(),
});
const group = resource.extend({
	status: text,
	services: z.array(text).nullish(),
});
const container = resource.extend({
	services: z
		.array(z.object({ slug: text, name: text, status: text.nullish() }))
		.nullish(),
});
const every = z.int().min(1).max(99);
const weekday = z.int().min(1).max(7);
const rule = z.union([
	z.object({ unit: z.literal('week'), every, weekdays: z.array(weekday) }),
	z.object({
		unit: z.literal('month'),
		every,
		by: z.literal('day'),
		days: z.array(z.int().min(1).max(31)),
	}),
	z.object({
		unit: z.literal('month'),
		every,
		by: z.literal('weekday'),
		ordinal: z.int().min(1).max(5),
		weekday,
	}),
]);
const maintenance = z.object({
	rule: rule.optional(),
	id: text,
	paused: z.boolean().nullish(),
	starts_on: text.nullish(),
	start_time: text.nullish(),
	duration_minutes: z.int().nullish(),
	timezone: text.nullish(),
	scheduled_occurrence: z.object({ id: text, starts_at: text }).nullish(),
});
const notice = z.object({
	id: text,
	title: z.string(),
	notice_type: text,
	status: text,
	severity: text.nullish(),
	lifecycle: text.nullish(),
	starts_at: text.nullish(),
	ends_at: text.nullish(),
	published: z.boolean().nullish(),
});
const detail = notice.extend({
	updates: z
		.array(
			z.object({
				id: text,
				status: text,
				body: z.string(),
				posted_at: text.nullish(),
			}),
		)
		.nullish(),
});

const operations = {
	'pages.list': operation(
		'pages.list',
		'GET',
		'/status_pages',
		z.strictObject({ ...paging }),
		z.object({ data: z.array(page), meta }),
		'List status pages by page.',
	),
	'pages.get': operation(
		'pages.get',
		'GET',
		'/status_pages/{subdomain}',
		z.strictObject({ subdomain: identifier }),
		z.object({ data: page }),
		'Read a status page.',
	),
	'services.list': operation(
		'services.list',
		'GET',
		'/status_pages/{subdomain}/services',
		z.strictObject({ subdomain: identifier }),
		z.object({ data: z.array(service) }),
		'List services for a status page.',
	),
	'services.get': operation(
		'services.get',
		'GET',
		'/status_pages/{subdomain}/services/{service_slug}',
		z.strictObject({ subdomain: identifier, service_slug: identifier }),
		z.object({ data: service }),
		'Read a service.',
	),
	'groups.list': operation(
		'groups.list',
		'GET',
		'/status_pages/{subdomain}/service_groups',
		z.strictObject({ subdomain: identifier }),
		z.object({ data: z.array(group) }),
		'List service groups for a status page.',
	),
	'groups.get': operation(
		'groups.get',
		'GET',
		'/status_pages/{subdomain}/service_groups/{service_group_slug}',
		z.strictObject({ subdomain: identifier, service_group_slug: identifier }),
		z.object({ data: group }),
		'Read a service group.',
	),
	'containers.list': operation(
		'containers.list',
		'GET',
		'/status_pages/{subdomain}/containers',
		z.strictObject({ subdomain: identifier }),
		z.object({ data: z.array(container) }),
		'List containers for a status page.',
	),
	'containers.get': operation(
		'containers.get',
		'GET',
		'/status_pages/{subdomain}/containers/{container_slug}',
		z.strictObject({ subdomain: identifier, container_slug: identifier }),
		z.object({ data: container }),
		'Read a container.',
	),
	'maintenance.list': operation(
		'maintenance.list',
		'GET',
		'/status_pages/{subdomain}/recurring_maintenances',
		z.strictObject({ subdomain: identifier }),
		z.object({ data: z.array(maintenance) }),
		'List recurring maintenance schedules for a status page.',
	),
	'maintenance.get': operation(
		'maintenance.get',
		'GET',
		'/status_pages/{subdomain}/recurring_maintenances/{recurring_maintenance_id}',
		z.strictObject({
			subdomain: identifier,
			recurring_maintenance_id: z.uuid(),
		}),
		z.object({ data: maintenance }),
		'Read a recurring maintenance schedule.',
	),
	'notices.list': operation(
		'notices.list',
		'GET',
		'/status_pages/{subdomain}/notices',
		z.strictObject({
			subdomain: identifier,
			...paging,
			notice_type: z.enum(['incident', 'maintenance', 'info']).optional(),
			status: text.optional(),
		}),
		z.object({ data: z.array(notice), meta }),
		'List notices by page.',
	),
	'notices.get': operation(
		'notices.get',
		'GET',
		'/status_pages/{subdomain}/notices/{notice_id}',
		z.strictObject({ subdomain: identifier, notice_id: z.uuid() }),
		z.object({ data: detail }),
		'Read a notice and its update history.',
	),
};
export const statuspalEndpoints = {
	pages: {
		list: operations['pages.list'].endpoint,
		get: operations['pages.get'].endpoint,
	},
	services: {
		list: operations['services.list'].endpoint,
		get: operations['services.get'].endpoint,
	},
	groups: {
		list: operations['groups.list'].endpoint,
		get: operations['groups.get'].endpoint,
	},
	containers: {
		list: operations['containers.list'].endpoint,
		get: operations['containers.get'].endpoint,
	},
	maintenance: {
		list: operations['maintenance.list'].endpoint,
		get: operations['maintenance.get'].endpoint,
	},
	notices: {
		list: operations['notices.list'].endpoint,
		get: operations['notices.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// fromEntries loses the link between each ID and its field type. Every ID
	// appears once and keeps the field from its own operation.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// fromEntries widens schema pairs to a union. Both schemas come from the
// same operation and we keep its ID unchanged.
export const statuspalEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// fromEntries erases per-ID types. Each ID retains its own risk and description.
export const statuspalEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const statuspalEndpointInputSchemas = project('input');
export const statuspalEndpointOutputSchemas = project('output');
