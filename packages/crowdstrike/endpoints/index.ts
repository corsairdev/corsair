import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { CrowdStrikeContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		CrowdStrikeContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid CrowdStrike input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected CrowdStrike response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const text = z.string().trim().min(1);
const page = z.strictObject({
	limit: z.number().int().min(1).max(100).optional(),
	offset: z.number().int().nonnegative().optional(),
	filter: text.optional(),
	sort: text.optional(),
});
const spotlight = page
	.omit({ offset: true })
	.extend({ after: text.optional(), filter: text });
const ids = z.strictObject({ ids: z.array(text).min(1).max(100) });
function result<T extends z.ZodType>(item: T) {
	return z.object({
		resources: z.array(item),
		errors: z.array(z.unknown()).max(0).nullish(),
		meta: z
			.object({
				pagination: z
					.object({
						offset: z.union([z.number(), z.string()]).nullish(),
						limit: z.number().nullish(),
						total: z.number().nullish(),
						after: z.string().nullish(),
						next: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
	});
}
const host = z.object({
	device_id: text,
	hostname: z.string().nullish(),
	platform_name: z.string().nullish(),
	status: z.string().nullish(),
	last_seen: z.string().nullish(),
	agent_version: z.string().nullish(),
});
const group = z.object({
	id: text,
	name: z.string().nullish(),
	group_type: z.string().nullish(),
	description: z.string().nullish(),
});
const vulnerability = z.object({
	id: text,
	aid: z.string().nullish(),
	status: z.string().nullish(),
	cve: z
		.object({
			id: z.string().nullish(),
			base_score: z.number().nullish(),
			severity: z.string().nullish(),
		})
		.nullish(),
});

const operations = {
	'hosts.list': operation(
		'List hosts by ID',
		'read',
		page,
		result(text),
		(a) => ({ path: '/devices/queries/devices/v1', query: a }),
	),
	'groups.list': operation(
		'List groups by ID',
		'read',
		page,
		result(text),
		(a) => ({ path: '/devices/queries/host-groups/v1', query: a }),
	),
	'alerts.list': operation(
		'List alerts by ID',
		'read',
		page,
		result(text),
		(a) => ({ path: '/alerts/queries/alerts/v2', query: a }),
	),
	'incidents.list': operation(
		'List incidents by ID',
		'read',
		page,
		result(text),
		(a) => ({ path: '/incidents/queries/incidents/v1', query: a }),
	),
	'behaviors.list': operation(
		'List behaviors by ID',
		'read',
		page,
		result(text),
		(a) => ({ path: '/incidents/queries/behaviors/v1', query: a }),
	),
	'vulnerabilities.list': operation(
		'List vulnerabilities by ID',
		'read',
		spotlight,
		result(text),
		(a) => ({ path: '/spotlight/queries/vulnerabilities/v1', query: a }),
	),
	'hosts.search': operation(
		'List hosts with details',
		'read',
		page.extend({ offset: text.optional() }),
		result(host),
		(a) => ({ path: '/devices/combined/devices/v1', query: a }),
	),
	'groups.search': operation(
		'List groups with details',
		'read',
		page,
		result(group),
		(a) => ({ path: '/devices/combined/host-groups/v1', query: a }),
	),
	'groups.members': operation(
		'List groups members by ID',
		'read',
		page.extend({ id: text }),
		result(text),
		(a) => ({ path: '/devices/queries/host-group-members/v1', query: a }),
	),
	'vulnerabilities.search': operation(
		'List vulnerabilities with details',
		'read',
		spotlight,
		result(vulnerability),
		(a) => ({ path: '/spotlight/combined/vulnerabilities/v1', query: a }),
	),
	'hosts.get': operation(
		'Read hosts by ID',
		'read',
		ids,
		result(host),
		(a) => ({ path: '/devices/entities/devices/v2', query: { ids: a.ids } }),
	),
	'groups.get': operation(
		'Read groups by ID',
		'read',
		ids,
		result(group),
		(a) => ({
			path: '/devices/entities/host-groups/v1',
			query: { ids: a.ids },
		}),
	),
	'vulnerabilities.get': operation(
		'Read vulnerabilities by ID',
		'read',
		ids,
		result(vulnerability),
		(a) => ({
			path: '/spotlight/entities/vulnerabilities/v2',
			query: { ids: a.ids },
		}),
	),
	'alerts.get': operation(
		'Read alerts by ID',
		'read',
		ids,
		result(
			z.object({
				composite_id: text,
				name: z.string().nullish(),
				severity: z.number().nullish(),
				status: z.string().nullish(),
				description: z.string().nullish(),
			}),
		),
		(a) => ({
			path: '/alerts/entities/alerts/v2',
			method: 'POST',
			body: { composite_ids: a.ids },
		}),
	),
	'incidents.get': operation(
		'Read incidents by ID',
		'read',
		ids,
		result(
			z.object({
				incident_id: text,
				name: z.string().nullish(),
				status: z.number().nullish(),
				fine_score: z.number().nullish(),
			}),
		),
		(a) => ({
			path: '/incidents/entities/incidents/GET/v1',
			method: 'POST',
			body: { ids: a.ids },
		}),
	),
	'behaviors.get': operation(
		'Read behaviors by ID',
		'read',
		ids,
		result(
			z.object({
				behavior_id: text,
				tactic: z.string().nullish(),
				technique: z.string().nullish(),
			}),
		),
		(a) => ({
			path: '/incidents/entities/behaviors/GET/v1',
			method: 'POST',
			body: { ids: a.ids },
		}),
	),
	'hosts.contain': operation(
		'Contain hosts',
		'destructive',
		ids,
		result(z.object({ id: text })).extend({
			resources: z.array(z.object({ id: text })).min(1),
		}),
		(a) => ({
			path: '/devices/entities/devices-actions/v2',
			method: 'POST',
			query: { action_name: 'contain' },
			body: a,
		}),
	),
	'hosts.liftContainment': operation(
		'Restore network access to contained hosts',
		'destructive',
		ids,
		result(z.object({ id: text })).extend({
			resources: z.array(z.object({ id: text })).min(1),
		}),
		(a) => ({
			path: '/devices/entities/devices-actions/v2',
			method: 'POST',
			query: { action_name: 'lift_containment' },
			body: a,
		}),
	),
};
export const crowdstrikeEndpoints = {
	hosts: {
		list: operations['hosts.list'].endpoint,
		search: operations['hosts.search'].endpoint,
		get: operations['hosts.get'].endpoint,
		contain: operations['hosts.contain'].endpoint,
		liftContainment: operations['hosts.liftContainment'].endpoint,
	},
	groups: {
		list: operations['groups.list'].endpoint,
		search: operations['groups.search'].endpoint,
		members: operations['groups.members'].endpoint,
		get: operations['groups.get'].endpoint,
	},
	alerts: {
		list: operations['alerts.list'].endpoint,
		get: operations['alerts.get'].endpoint,
	},
	incidents: {
		list: operations['incidents.list'].endpoint,
		get: operations['incidents.get'].endpoint,
	},
	behaviors: {
		list: operations['behaviors.list'].endpoint,
		get: operations['behaviors.get'].endpoint,
	},
	vulnerabilities: {
		list: operations['vulnerabilities.list'].endpoint,
		search: operations['vulnerabilities.search'].endpoint,
		get: operations['vulnerabilities.get'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const crowdstrikeEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const crowdstrikeEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const crowdstrikeEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const crowdstrikeEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
