import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestSpec } from '../client';
import { send } from '../client';
import type { InstatusContext } from '../index';

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: Input,
	output: Output,
	wire: (args: z.output<Input>) => RequestSpec,
) {
	const endpoint: CorsairEndpoint<
		InstatusContext,
		z.input<Input>,
		z.output<Output>
	> = async (ctx, args) => {
		const valid = input.safeParse(args);
		if (!valid.success)
			throw new Error(
				'Invalid Instatus input (' + valid.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(valid.data)));
		if (!result.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid Instatus response'
					: 'Invalid Instatus response. The change may have succeeded. Check before retrying.',
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const id = z.string().regex(/^[a-zA-Z0-9_-]+$/);
const page = z.object({
	id,
	name: z.string(),
	status: z.string(),
	subdomain: z.string(),
});
const component = z.object({
	id,
	name: z.string(),
	status: z.string(),
	description: z.string().nullish(),
	showUptime: z.boolean().optional(),
	order: z.number().optional(),
});
const update = z.object({
	id,
	message: z.string(),
	status: z.string(),
	started: z.string().optional(),
	notify: z.boolean().optional(),
});
const incident = z.object({
	id,
	name: z.string(),
	status: z.string(),
	started: z.string(),
	resolved: z.string().nullish(),
	updates: z.array(update).optional(),
	components: z.array(component).optional(),
});
const maintenance = z.object({
	id,
	name: z.string(),
	status: z.string(),
	start: z.string(),
	duration: z.number().nullable(),
	updates: z.array(update).optional(),
});
const metric = z.object({
	id,
	name: z.string(),
	uptime: z.number().nullable(),
});
const uptime = z.object({
	start: z.string(),
	end: z.string(),
	uptime: z.number().nullable(),
	components: z.array(metric.extend({ children: z.array(metric).optional() })),
});
const state = z.enum(['INVESTIGATING', 'IDENTIFIED', 'MONITORING', 'RESOLVED']);
const impact = z.strictObject({
	id,
	status: z.enum([
		'OPERATIONAL',
		'UNDERMAINTENANCE',
		'DEGRADEDPERFORMANCE',
		'PARTIALOUTAGE',
		'MAJOROUTAGE',
	]),
	customImpactPercentage: z.number().min(0).max(100).optional(),
});
const localized = z.record(z.string(), z.string());

const operations = {
	'pages.list': operation(
		'read',
		'List status pages',
		z.strictObject({
			page: z.int().positive().optional(),
			per_page: z.int().min(1).max(100).optional(),
		}),
		z.array(page),
		(fields) => ({ method: 'GET', path: `/v2/pages`, fields }),
	),
	'components.list': operation(
		'read',
		'List page components',
		z.strictObject({
			pageId: id,
			page: z.int().positive().optional(),
			per_page: z.int().min(1).max(100).optional(),
		}),
		z.array(component),
		({ pageId, ...fields }) => ({
			method: 'GET',
			path: `/v2/${pageId}/components`,
			fields,
		}),
	),
	'components.get': operation(
		'read',
		'Get a component',
		z.strictObject({ pageId: id, componentId: id }),
		component,
		({ pageId, componentId, ...fields }) => ({
			method: 'GET',
			path: `/v2/${pageId}/components/${componentId}`,
			fields,
		}),
	),
	'maintenances.list': operation(
		'read',
		'List page maintenances',
		z.strictObject({
			pageId: id,
			page: z.int().positive().optional(),
			per_page: z.int().min(1).max(100).optional(),
		}),
		z.array(maintenance),
		({ pageId, ...fields }) => ({
			method: 'GET',
			path: `/v2/${pageId}/maintenances`,
			fields,
		}),
	),
	'maintenances.get': operation(
		'read',
		'Get a maintenance',
		z.strictObject({ pageId: id, maintenanceId: id }),
		maintenance,
		({ pageId, maintenanceId, ...fields }) => ({
			method: 'GET',
			path: `/v1/${pageId}/maintenances/${maintenanceId}`,
			fields,
		}),
	),
	'incidents.list': operation(
		'read',
		'List page incidents',
		z.strictObject({
			pageId: id,
			page: z.int().positive().optional(),
			per_page: z.int().min(1).max(100).optional(),
		}),
		z.array(incident),
		({ pageId, ...fields }) => ({
			method: 'GET',
			path: `/v1/${pageId}/incidents`,
			fields,
		}),
	),
	'incidents.get': operation(
		'read',
		'Get an incident',
		z.strictObject({ pageId: id, incidentId: id }),
		incident,
		({ pageId, incidentId, ...fields }) => ({
			method: 'GET',
			path: `/v1/${pageId}/incidents/${incidentId}`,
			fields,
		}),
	),
	'pages.uptime': operation(
		'read',
		'Read uptime by component',
		z.strictObject({
			pageId: id,
			start: z.iso.datetime({ offset: true }).optional(),
			end: z.iso.datetime({ offset: true }).optional(),
		}),
		uptime,
		({ pageId, ...fields }) => ({
			method: 'GET',
			path: `/v2/${pageId}/uptime`,
			fields,
		}),
	),
	'incidents.create': operation(
		'destructive',
		'Create an incident with explicit publishing and notification choices',
		z.strictObject({
			pageId: id,
			name: z.string().min(1),
			shouldPublish: z.boolean(),
			message: z.string().min(1),
			status: state,
			started: z.iso.datetime({ offset: true }),
			notify: z.boolean(),
			components: z.array(id),
			statuses: z.array(impact).optional(),
			translations: z
				.strictObject({
					message: localized.optional(),
					name: localized.optional(),
				})
				.optional(),
		}),
		incident,
		({ pageId, ...fields }) => ({
			method: 'POST',
			path: `/v1/${pageId}/incidents`,
			fields,
		}),
	),
	'updates.get': operation(
		'read',
		'Get one incident update',
		z.strictObject({ pageId: id, incidentId: id, updateId: id }),
		update,
		({ pageId, incidentId, updateId, ...fields }) => ({
			method: 'GET',
			path: `/v1/${pageId}/incidents/${incidentId}/incident-updates/${updateId}`,
			fields,
		}),
	),
	'updates.create': operation(
		'destructive',
		'Post an incident update or resolution',
		z
			.strictObject({
				pageId: id,
				incidentId: id,
				message: z.string().min(1),
				status: state,
				started: z.iso.datetime({ offset: true }),
				notify: z.boolean(),
				components: z.array(id),
				statuses: z.array(impact),
				translations: z
					.strictObject({ message: localized.optional() })
					.optional(),
			})
			.refine(({ components, statuses }) => {
				const included = new Set(components);
				return statuses.every((entry) => included.has(entry.id));
			}, 'Each status must refer to a listed component'),
		update,
		({ pageId, incidentId, ...fields }) => ({
			method: 'POST',
			path: `/v1/${pageId}/incidents/${incidentId}/incident-updates`,
			fields,
		}),
	),
	'updates.delete': operation(
		'destructive',
		'Delete a record from updates',
		z.strictObject({ pageId: id, incidentId: id, updateId: id }),
		z.object({ id }),
		({ pageId, incidentId, updateId, ...fields }) => ({
			method: 'DELETE',
			path: `/v1/${pageId}/incidents/${incidentId}/incident-updates/${updateId}`,
			fields,
		}),
	),
	'incidents.delete': operation(
		'destructive',
		'Delete a record from incidents',
		z.strictObject({ pageId: id, incidentId: id }),
		z.object({ id }),
		({ pageId, incidentId, ...fields }) => ({
			method: 'DELETE',
			path: `/v1/${pageId}/incidents/${incidentId}`,
			fields,
		}),
	),
	'maintenances.delete': operation(
		'destructive',
		'Delete a record from maintenances',
		z.strictObject({ pageId: id, maintenanceId: id }),
		z.object({ id }),
		({ pageId, maintenanceId, ...fields }) => ({
			method: 'DELETE',
			path: `/v1/${pageId}/maintenances/${maintenanceId}`,
			fields,
		}),
	),
	'components.delete': operation(
		'destructive',
		'Delete a record from components',
		z.strictObject({ pageId: id, componentId: id }),
		z.object({ id }),
		({ pageId, componentId, ...fields }) => ({
			method: 'DELETE',
			path: `/v1/${pageId}/components/${componentId}`,
			fields,
		}),
	),
};
export const instatusEndpoints = {
	pages: {
		list: operations['pages.list'].endpoint,
		uptime: operations['pages.uptime'].endpoint,
	},
	components: {
		list: operations['components.list'].endpoint,
		get: operations['components.get'].endpoint,
		delete: operations['components.delete'].endpoint,
	},
	maintenances: {
		list: operations['maintenances.list'].endpoint,
		get: operations['maintenances.get'].endpoint,
		delete: operations['maintenances.delete'].endpoint,
	},
	incidents: {
		list: operations['incidents.list'].endpoint,
		get: operations['incidents.get'].endpoint,
		create: operations['incidents.create'].endpoint,
		delete: operations['incidents.delete'].endpoint,
	},
	updates: {
		get: operations['updates.get'].endpoint,
		create: operations['updates.create'].endpoint,
		delete: operations['updates.delete'].endpoint,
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
export const instatusEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const instatusEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const instatusEndpointInputSchemas = project('input');
export const instatusEndpointOutputSchemas = project('output');
