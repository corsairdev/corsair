import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { OhDearContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		OhDearContext,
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
				`Invalid OhDear ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid OhDear ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const identifier = z.int().positive();
const page = {
	page: identifier.optional(),
	pageSize: z.int().min(1).max(1000).optional(),
};
const meta = z
	.object({
		current_page: z.int().nullish(),
		last_page: z.int().nullish(),
		per_page: z.int().nullish(),
		total: z.int().nullish(),
	})
	.nullish();
const checkType = z.enum([
	'uptime',
	'performance',
	'certificate_health',
	'broken_links',
	'mixed_content',
	'lighthouse',
	'cron',
	'application_health',
	'sitemap',
	'dns',
	'domain',
	'ai',
	'ports',
	'dns_blocklist',
]);
const check = z.object({
	id: identifier,
	type: z.string(),
	enabled: z.boolean(),
	latest_run_ended_at: z.string().nullish(),
	latest_run_result: z.string().nullish(),
	average_response_time_in_ms: z.number().nullish(),
});
// Oh Dear can derive the label from the URL, including credentials and query parameters.
const monitor = z.object({
	id: identifier,
	team_id: identifier.nullish(),
	type: z.string(),
	tags: z.array(z.string()).nullish(),
	latest_run_date: z.string().nullish(),
	summarized_check_result: z.string().nullish(),
	checks: z.array(check).nullish(),
});
const update = z.object({
	id: identifier,
	title: z.string(),
	severity: z.string(),
	time: z.string(),
	pinned: z.boolean().nullish(),
});
const statusPage = z.object({
	id: identifier,
	title: z.string(),
	timezone: z.string().nullish(),
	summarized_status: z.string().nullish(),
	updates: z.array(update).nullish(),
	monitors: z.array(z.object({ id: identifier })).nullish(),
});
const timestamp = z
	.string()
	.regex(/^[0-9]{14}$/)
	.refine((value) => {
		const iso = value.replace(
			/^(.{4})(..)(..)(..)(..)(..)$/,
			'$1-$2-$3T$4:$5:$6Z',
		);
		const date = new Date(iso);
		return (
			Number.isFinite(date.valueOf()) &&
			date.toISOString().slice(0, 19) === iso.slice(0, 19)
		);
	}, 'Expected a valid timestamp in YYYYMMDDHHmmss format');
const range = {
	monitorId: identifier,
	startedAt: timestamp,
	endedAt: timestamp,
};
const ordered = (v: { startedAt: string; endedAt: string }) =>
	v.startedAt < v.endedAt;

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
		OhDearContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const result = input.safeParse(raw);
		if (!result.success) throw new Error('Invalid OhDear ' + id + ' input');
		const params: Record<string, string> = {};
		// Keep the schema-validated values intact while separating path parameters from the body.
		const fields: Record<string, unknown> = {};
		for (const [field, value] of Object.entries(result.data)) {
			if (path.includes('{' + field + '}')) {
				const part = String(value);
				if (!part || part === '.' || part === '..')
					throw new Error('Invalid OhDear ' + id + ' path');
				params[field] = part;
			} else if (value !== undefined) fields[field] = value;
		}
		const payload = Object.keys(fields).length ? fields : undefined;
		const response = await send(ctx.key, method, path, params, payload);
		const parsed = output.safeParse(response);
		if (!parsed.success) throw new Error('Invalid OhDear ' + id + ' response');
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const target = z.url({ protocol: /^https?$/ }).refine((value) => {
	try {
		const u = new URL(value);
		return !u.username && !u.password;
	} catch {
		return false;
	}
});
const settings = {
	friendly_name: z.string().trim().min(1).optional(),
	group_name: z.string().trim().min(1).optional(),
	tags: z.array(z.string().trim().min(1)).optional(),
};

const operations = {
	'monitors.create': mutation(
		'monitors.create',
		'POST',
		'/api/monitors',
		z.strictObject({
			url: target,
			team_id: identifier,
			type: z.literal('http'),
			...settings,
		}),
		monitor,
		'write',
		'Create an HTTP monitor for a team.',
	),
	'monitors.update': mutation(
		'monitors.update',
		'PUT',
		'/api/monitors/{monitorId}',
		z
			.strictObject({
				monitorId: identifier,
				url: target.optional(),
				...settings,
			})
			.refine(
				(v) =>
					v.url !== undefined ||
					v.friendly_name !== undefined ||
					v.group_name !== undefined ||
					v.tags !== undefined,
			),
		monitor,
		'write',
		'Change the URL, name, group or tags of a monitor.',
	),
	'monitors.delete': mutation(
		'monitors.delete',
		'DELETE',
		'/api/monitors/{monitorId}',
		z.strictObject({ monitorId: identifier }),
		z.object({ status: z.literal(204) }),
		'destructive',
		'Delete a monitor and stop its checks.',
	),

	'monitors.list': operation(
		'monitors.list',
		'GET',
		'/api/monitors',
		z.strictObject({
			...page,
			teams: z
				.string()
				.regex(/^[0-9]+(,[0-9]+)*$/)
				.optional(),
			tag: z.string().min(1).optional(),
			sort: z
				.enum([
					'url',
					'-url',
					'created_at',
					'-created_at',
					'updated_at',
					'-updated_at',
				])
				.optional(),
		}),
		z.object({ data: z.array(monitor), meta }),
		'List visible monitors, optionally filtered by tag or comma-separated team IDs.',
	),
	'monitors.get': operation(
		'monitors.get',
		'GET',
		'/api/monitors/{monitorId}',
		z.strictObject({ monitorId: identifier }),
		monitor,
		'Read the latest monitor result and enabled checks.',
	),
	'checks.summary': operation(
		'checks.summary',
		'GET',
		'/api/monitors/{monitorId}/check-summary/{checkType}',
		z.strictObject({ monitorId: identifier, checkType }),
		z.object({ result: z.string().nullable() }),
		'Read the latest result for a check. Disabled checks return null.',
	),
	'checks.runs': operation(
		'checks.runs',
		'GET',
		'/api/monitors/{monitorId}/checks/{checkType}/runs',
		z.strictObject({
			...page,
			monitorId: identifier,
			checkType,
			result: z.enum(['succeeded', 'warning', 'failed']).optional(),
			startedAfter: timestamp.optional(),
			startedBefore: timestamp.optional(),
		}),
		z.object({
			data: z.array(
				z.object({
					id: identifier,
					check_id: identifier,
					check_type: z.string(),
					result: z.string(),
					started_at: z.string().nullish(),
					ended_at: z.string(),
				}),
			),
			meta,
		}),
		'List check runs, optionally filtering by result and start time.',
	),
	'availability.uptime': operation(
		'availability.uptime',
		'GET',
		'/api/monitors/{monitorId}/uptime',
		z
			.strictObject({ ...range, split: z.enum(['hour', 'day', 'month']) })
			.refine(ordered, 'End time must follow start time'),
		z.array(z.object({ datetime: z.string(), uptime_percentage: z.number() })),
		'Read uptime percentages by UTC hour, day or month.',
	),
	'availability.downtime': operation(
		'availability.downtime',
		'GET',
		'/api/monitors/{monitorId}/downtime',
		z
			.strictObject({ ...page, ...range })
			.refine(ordered, 'End time must follow start time'),
		z.object({
			data: z.array(
				z.object({
					id: identifier,
					started_at: z.string(),
					ended_at: z.string().nullable(),
				}),
			),
			meta,
		}),
		'List downtime intervals in UTC. Ongoing outages have a null end time.',
	),
	'maintenance.list': operation(
		'maintenance.list',
		'GET',
		'/api/monitors/{monitorId}/maintenance-periods',
		z.strictObject({
			...page,
			monitorId: identifier,
			startedAt: timestamp.optional(),
			endedAt: timestamp.optional(),
		}),
		z.object({
			data: z.array(
				z.object({
					id: identifier,
					monitor_id: z.union([identifier, z.string()]).nullish(),
					name: z.string().nullish(),
					starts_at: z.string(),
					ends_at: z.string(),
				}),
			),
			meta,
		}),
		'List maintenance windows in the team timezone.',
	),
	'statusPages.list': operation(
		'statusPages.list',
		'GET',
		'/api/status-pages',
		z.strictObject({ ...page }),
		z.object({ data: z.array(statusPage), meta }),
		'List visible status pages and their current status.',
	),
	'statusPages.get': operation(
		'statusPages.get',
		'GET',
		'/api/status-pages/{statusPageId}',
		z.strictObject({
			statusPageId: identifier,
			locale: z.string().min(1).optional(),
		}),
		statusPage,
		'Read the status and recent updates for one page.',
	),
	'statusPages.updates': operation(
		'statusPages.updates',
		'GET',
		'/api/status-pages/{statusPageId}/updates',
		z.strictObject({
			...page,
			statusPageId: identifier,
			locale: z.string().min(1).optional(),
		}),
		z.object({ data: z.array(update), meta }),
		'List update titles, timestamps, severity and pinned state.',
	),
};
export const ohdearEndpoints = {
	monitors: {
		create: operations['monitors.create'].endpoint,
		update: operations['monitors.update'].endpoint,
		delete: operations['monitors.delete'].endpoint,
		list: operations['monitors.list'].endpoint,
		get: operations['monitors.get'].endpoint,
	},
	checks: {
		summary: operations['checks.summary'].endpoint,
		runs: operations['checks.runs'].endpoint,
	},
	availability: {
		uptime: operations['availability.uptime'].endpoint,
		downtime: operations['availability.downtime'].endpoint,
	},
	maintenance: { list: operations['maintenance.list'].endpoint },
	statusPages: {
		list: operations['statusPages.list'].endpoint,
		get: operations['statusPages.get'].endpoint,
		updates: operations['statusPages.updates'].endpoint,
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
export const ohdearEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const ohdearEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const ohdearEndpointInputSchemas = project('input');
export const ohdearEndpointOutputSchemas = project('output');
