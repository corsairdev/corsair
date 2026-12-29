import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { IlertContext } from '../index';

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: Input,
	output: Output,
	wire: (args: z.output<Input>) => RequestSpec,
) {
	const endpoint: CorsairEndpoint<
		IlertContext,
		z.input<Input>,
		z.output<Output>
	> = async (ctx, args) => {
		const valid = input.safeParse(args);
		if (!valid.success)
			throw new Error(
				'Invalid Ilert input (' + valid.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(valid.data)));
		if (!result.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid Ilert response'
					: 'Invalid Ilert response. The change may have succeeded. Check before retrying.',
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const id = z.int().positive();
const named = z.object({ id, name: z.string() });
const alert = z.object({
	id,
	summary: z.string(),
	status: z.string(),
	details: z.string().nullish(),
	reportTime: z.string().nullish(),
	resolvedOn: z.string().nullish(),
	priority: z.string().nullish(),
});
const incident = z.object({
	id,
	title: z.string(),
	summary: z.string().nullish(),
	status: z.string().optional(),
	number: z.int().optional(),
	severity: z.number().nullish(),
	declaredAt: z.string().nullish(),
	resolvedAt: z.string().nullish(),
});
const schedule = named.extend({
	type: z.string().optional(),
	showGaps: z.boolean().optional(),
});
const team = named.extend({ visibility: z.string().optional() });
const service = named.extend({
	status: z.string().optional(),
	description: z.string().nullish(),
	alias: z.string().nullish(),
});
const statusPage = named.extend({
	domain: z.string().nullish(),
	subdomain: z.string().nullish(),
});
const policy = named.extend({
	repeating: z.boolean().optional(),
	frequency: z.number().nullish(),
	delayMin: z.number().nullish(),
});

const operations = {
	'teams.list': operation(
		'read',
		'List teams',
		z.strictObject({
			'start-index': z.int().nonnegative().optional(),
			'max-results': z.int().min(1).max(100).optional(),
		}),
		z.array(team),
		(fields) => ({ method: 'GET', path: `/api/teams`, fields }),
	),
	'teams.get': operation(
		'read',
		'Get one team',
		z.strictObject({ id }),
		team,
		({ id, ...fields }) => ({
			method: 'GET',
			path: `/api/teams/${id}`,
			fields,
		}),
	),
	'alerts.list': operation(
		'read',
		'List alerts',
		z.strictObject({
			'start-index': z.int().nonnegative().optional(),
			'max-results': z.int().min(1).max(100).optional(),
			from: z.iso.datetime({ offset: true }).optional(),
			until: z.iso.datetime({ offset: true }).optional(),
		}),
		z.array(alert),
		(fields) => ({ method: 'GET', path: `/api/alerts`, fields }),
	),
	'alerts.get': operation(
		'read',
		'Get one alert',
		z.strictObject({ id }),
		alert,
		({ id, ...fields }) => ({
			method: 'GET',
			path: `/api/alerts/${id}`,
			fields,
		}),
	),
	'incidents.list': operation(
		'read',
		'List incidents',
		z.strictObject({
			'start-index': z.int().nonnegative().optional(),
			'max-results': z.int().min(1).max(100).optional(),
			from: z.iso.datetime({ offset: true }).optional(),
			until: z.iso.datetime({ offset: true }).optional(),
		}),
		z.array(incident),
		(fields) => ({ method: 'GET', path: `/api/incidents`, fields }),
	),
	'incidents.get': operation(
		'read',
		'Get one incident',
		z.strictObject({ id }),
		incident,
		({ id, ...fields }) => ({
			method: 'GET',
			path: `/api/incidents/${id}`,
			fields,
		}),
	),
	'schedules.list': operation(
		'read',
		'List schedules',
		z.strictObject({
			'start-index': z.int().nonnegative().optional(),
			'max-results': z.int().min(1).max(20).optional(),
		}),
		z.array(schedule),
		(fields) => ({ method: 'GET', path: `/api/schedules`, fields }),
	),
	'schedules.get': operation(
		'read',
		'Get one schedule',
		z.strictObject({ id }),
		schedule,
		({ id, ...fields }) => ({
			method: 'GET',
			path: `/api/schedules/${id}`,
			fields,
		}),
	),
	'services.list': operation(
		'read',
		'List services',
		z.strictObject({
			'start-index': z.int().nonnegative().optional(),
			'max-results': z.int().min(1).max(100).optional(),
			query: z.string().optional(),
		}),
		z.array(service),
		(fields) => ({ method: 'GET', path: `/api/services`, fields }),
	),
	'services.get': operation(
		'read',
		'Get one service',
		z.strictObject({ id }),
		service,
		({ id, ...fields }) => ({
			method: 'GET',
			path: `/api/services/${id}`,
			fields,
		}),
	),
	'statusPages.list': operation(
		'read',
		'List status pages',
		z.strictObject({
			'start-index': z.int().nonnegative().optional(),
			'max-results': z.int().min(1).max(50).optional(),
		}),
		z.array(statusPage),
		(fields) => ({ method: 'GET', path: `/api/status-pages`, fields }),
	),
	'statusPages.get': operation(
		'read',
		'Get one status page',
		z.strictObject({ id }),
		statusPage,
		({ id, ...fields }) => ({
			method: 'GET',
			path: `/api/status-pages/${id}`,
			fields,
		}),
	),
	'policies.list': operation(
		'read',
		'List escalation policies',
		z.strictObject({
			'start-index': z.int().nonnegative().optional(),
			'max-results': z.int().min(1).max(50).optional(),
		}),
		z.array(policy),
		(fields) => ({ method: 'GET', path: `/api/escalation-policies`, fields }),
	),
	'policies.get': operation(
		'read',
		'Get one escalation policy',
		z.strictObject({ id }),
		policy,
		({ id, ...fields }) => ({
			method: 'GET',
			path: `/api/escalation-policies/${id}`,
			fields,
		}),
	),
	'alerts.accept': operation(
		'destructive',
		'Accept an alert',
		z.strictObject({ id }),
		alert,
		({ id, ...fields }) => ({
			method: 'PUT',
			path: `/api/alerts/${id}/accept`,
			fields,
		}),
	),
	'alerts.resolve': operation(
		'destructive',
		'Resolve an alert',
		z.strictObject({ id }),
		alert,
		({ id, ...fields }) => ({
			method: 'PUT',
			path: `/api/alerts/${id}/resolve`,
			fields,
		}),
	),
	'incidents.create': operation(
		'destructive',
		'Declare an incident',
		z.strictObject({
			title: z.string().trim().min(1),
			summary: z.string().optional(),
		}),
		incident,
		(fields) => ({ method: 'POST', path: `/api/incidents`, fields }),
	),
};
export const ilertEndpoints = {
	teams: {
		list: operations['teams.list'].endpoint,
		get: operations['teams.get'].endpoint,
	},
	alerts: {
		list: operations['alerts.list'].endpoint,
		get: operations['alerts.get'].endpoint,
		accept: operations['alerts.accept'].endpoint,
		resolve: operations['alerts.resolve'].endpoint,
	},
	incidents: {
		list: operations['incidents.list'].endpoint,
		get: operations['incidents.get'].endpoint,
		create: operations['incidents.create'].endpoint,
	},
	schedules: {
		list: operations['schedules.list'].endpoint,
		get: operations['schedules.get'].endpoint,
	},
	services: {
		list: operations['services.list'].endpoint,
		get: operations['services.get'].endpoint,
	},
	statusPages: {
		list: operations['statusPages.list'].endpoint,
		get: operations['statusPages.get'].endpoint,
	},
	policies: {
		list: operations['policies.list'].endpoint,
		get: operations['policies.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const ilertEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const ilertEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const ilertEndpointInputSchemas = project('input');
export const ilertEndpointOutputSchemas = project('output');
