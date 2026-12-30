import type { CorsairEndpoint } from 'corsair/core';
import { ApiError, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { HomeAssistantContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	output: O,
	description: string,
	route: (args: z.output<I>) => Request,
	riskLevel: 'read' | 'write' | 'destructive' = 'read',
) {
	const endpoint: CorsairEndpoint<
		HomeAssistantContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid HomeAssistant input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'request'),
			);
		const changing = riskLevel !== 'read';
		const wire = route(parsed.data);
		const refresh = (
			ctx as HomeAssistantContext & { _refreshAuth?: () => Promise<string> }
		)._refreshAuth;
		// A service may report a permission failure after earlier script steps ran.
		const value = await request(ctx.key, wire, changing).catch(
			async (error) => {
				if (
					!changing ||
					wire.path.startsWith('services/') ||
					!refresh ||
					!(error instanceof ApiError) ||
					error.status !== 401
				)
					throw error;
				return request(await refresh(), wire, changing);
			},
		);
		const result = output.safeParse(value);
		if (!result.success)
			throw new Error(
				'Invalid HomeAssistant response.' +
					(changing ? ' Check the outcome before retrying.' : ''),
			);
		return result.data;
	};
	return { input, output, description, riskLevel, endpoint };
}

const empty = z.strictObject({}),
	text = z.string(),
	entity_id = text.regex(/^[a-z0-9_]+\.[a-z0-9_]+$/);
const segment = text
	.min(1)
	.refine(
		(value) => value !== '.' && value !== '..' && !/[\\/\p{Cc}]/u.test(value),
	);
const iso = z.iso.datetime({ offset: true });
const message = z.looseObject({ message: text });
// Integrations define their own state attributes and service fields.
const data = z.record(text, z.unknown());
const stateFields = {
	entity_id,
	state: text,
	attributes: data.nullish(),
	last_changed: text.nullish(),
	last_updated: text.nullish(),
	last_reported: text.nullish(),
	context: z.looseObject({ id: text.nullish() }).nullish(),
};
function stripMediaCredentials<
	T extends { entity_id?: string; attributes?: Record<string, unknown> | null },
>(record: T) {
	if (
		record.attributes &&
		/^(camera|image|media_player)\./.test(record.entity_id ?? '')
	) {
		const { access_token, entity_picture, ...safe } = record.attributes;
		record.attributes = safe;
	}
	return record;
}
const state = z.looseObject(stateFields).transform(stripMediaCredentials);
const changed = state.array();
const action = z.strictObject({
	domain: segment,
	service: segment,
	return_response: z.boolean().optional(),
	data: z.looseObject({
		entity_id: z
			.union([entity_id, entity_id.array(), z.literal('all')])
			.optional(),
		area_id: z.union([text, text.array()]).optional(),
		device_id: z.union([text, text.array()]).optional(),
		brightness: z.int().min(0).max(255).optional(),
		transition: z.number().nonnegative().optional(),
	}),
});
const historyInput = z.strictObject({
	timestamp: iso.optional(),
	filter_entity_id: entity_id.array().min(1),
	end_time: iso.optional(),
	minimal_response: z.boolean().optional(),
	no_attributes: z.boolean().optional(),
	skip_initial_state: z.boolean().optional(),
	significant_changes_only: z.boolean().optional(),
});
const logbookInput = z
	.strictObject({
		timestamp: iso.optional(),
		end_time: iso.optional(),
		period: z.int().positive().optional(),
		entity: entity_id.array().min(1).optional(),
		context_id: text.optional(),
	})
	.refine((a) => a.entity === undefined || a.context_id === undefined, {
		path: ['context_id'],
	});
const period = (start?: string) =>
	start ? '/' + encodeURIComponent(start) : '';

const operations = {
	'system.status': operation(
		empty,
		message,
		'Check that the authenticated REST API is running.',
		() => ({ path: '' }),
		'read',
	),
	'system.config': operation(
		empty,
		z.looseObject({
			version: text,
			components: text.array(),
			location_name: text.optional(),
			time_zone: text.optional(),
			unit_system: data.optional(),
		}),
		'Read core settings, including geographic coordinates and loaded integrations.',
		() => ({ path: 'config' }),
		'read',
	),
	'system.state': operation(
		empty,
		z.looseObject({
			state: text,
			recorder_state: z
				.looseObject({
					migration_in_progress: z.boolean(),
					migration_is_live: z.boolean(),
				})
				.optional(),
		}),
		'Check startup and database migration status.',
		() => ({ path: 'core/state' }),
		'read',
	),
	'system.components': operation(
		empty,
		text.array(),
		'List the loaded integrations.',
		() => ({ path: 'components' }),
		'read',
	),
	'system.checkConfig': operation(
		empty,
		z.looseObject({
			result: z.enum(['valid', 'invalid']),
			errors: text.nullish(),
			warnings: text.nullish(),
		}),
		'Validate configuration.yaml without reloading it. Requires admin access.',
		() => ({ path: 'config/core/check_config', method: 'POST', body: {} }),
		'read',
	),
	'system.errorLog': operation(
		empty,
		FileOutputSchema,
		'Download the current error log as a text file. Requires admin access and file logging.',
		() => ({ path: 'error_log', file: true }),
		'read',
	),
	'states.list': operation(
		empty,
		changed,
		'List visible entities and their current states.',
		() => ({ path: 'states' }),
		'read',
	),
	'states.get': operation(
		z.strictObject({ entity_id }),
		state,
		'Read an entity by ID from states.list.',
		(a) => ({ path: 'states/' + a.entity_id }),
		'read',
	),
	'states.set': operation(
		z.strictObject({
			entity_id,
			state: text.max(255),
			attributes: data.optional(),
			force_update: z.boolean().optional(),
		}),
		state,
		'Create or replace a displayed state and all attributes. Omitted attributes disappear. This can trigger automations. Use services.call to control a device.',
		({ entity_id, ...body }) => ({
			path: 'states/' + entity_id,
			method: 'POST',
			body,
		}),
		'destructive',
	),
	'states.delete': operation(
		z.strictObject({ entity_id }),
		message,
		'Remove a state. This can trigger automations. The device may report it again.',
		(a) => ({ path: 'states/' + a.entity_id, method: 'DELETE' }),
		'destructive',
	),
	'services.list': operation(
		empty,
		z.looseObject({ domain: text, services: data }).array(),
		'List actions and their input fields by domain.',
		() => ({ path: 'services' }),
		'read',
	),
	'services.call': operation(
		action,
		z.union([
			changed,
			z.looseObject({
				changed_states: changed,
				service_response: z.unknown().optional(),
			}),
		]),
		'Run a service from services.list. Actions may unlock doors, disarm alarms, operate devices or send messages. Request return_response only for actions that support it.',
		(a) => ({
			path:
				'services/' +
				encodeURIComponent(a.domain) +
				'/' +
				encodeURIComponent(a.service),
			method: 'POST',
			body: a.data,
			query: { return_response: a.return_response ? '' : undefined },
		}),
		'destructive',
	),
	'events.list': operation(
		empty,
		z.looseObject({ event: text, listener_count: z.number() }).array(),
		'List event names with active listener counts.',
		() => ({ path: 'events' }),
		'read',
	),
	'events.fire': operation(
		z.strictObject({ event_type: segment, data: data.optional() }),
		message,
		'Fire an event as admin. It can trigger automations and is recorded in the database.',
		(a) => ({
			path: 'events/' + encodeURIComponent(a.event_type),
			method: 'POST',
			body: a.data ?? {},
		}),
		'destructive',
	),
	'history.list': operation(
		historyInput,
		z
			.looseObject({ ...stateFields, entity_id: entity_id.optional() })
			.transform(stripMediaCredentials)
			.array()
			.array(),
		'Read state changes grouped by entity. Supply IDs from states.list. Defaults to the last day.',
		(a) => ({
			path: 'history/period' + period(a.timestamp),
			query: {
				filter_entity_id: a.filter_entity_id.join(','),
				end_time: a.end_time,
				minimal_response: a.minimal_response ? '1' : undefined,
				no_attributes: a.no_attributes ? '1' : undefined,
				skip_initial_state: a.skip_initial_state ? '1' : undefined,
				significant_changes_only:
					a.significant_changes_only === false ? '0' : undefined,
			},
		}),
		'read',
	),
	'history.logbook': operation(
		logbookInput,
		z
			.looseObject({
				when: z.union([text, z.number()]),
				name: text.nullish(),
				entity_id: text.nullish(),
				message: text.nullish(),
			})
			.array(),
		'Read logbook entries for a time window or a context ID from a state.',
		(a) => ({
			path: 'logbook' + period(a.timestamp),
			query: {
				entity: a.entity?.join(','),
				end_time: a.end_time,
				period: a.period,
				context_id: a.context_id,
			},
		}),
		'read',
	),
};
export const homeassistantEndpoints = {
	system: {
		status: operations['system.status'].endpoint,
		config: operations['system.config'].endpoint,
		state: operations['system.state'].endpoint,
		components: operations['system.components'].endpoint,
		checkConfig: operations['system.checkConfig'].endpoint,
		errorLog: operations['system.errorLog'].endpoint,
	},
	states: {
		list: operations['states.list'].endpoint,
		get: operations['states.get'].endpoint,
		set: operations['states.set'].endpoint,
		delete: operations['states.delete'].endpoint,
	},
	services: {
		list: operations['services.list'].endpoint,
		call: operations['services.call'].endpoint,
	},
	events: {
		list: operations['events.list'].endpoint,
		fire: operations['events.fire'].endpoint,
	},
	history: {
		list: operations['history.list'].endpoint,
		logbook: operations['history.logbook'].endpoint,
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
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const homeassistantEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const homeassistantEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const homeassistantEndpointInputSchemas = project('input');
export const homeassistantEndpointOutputSchemas = project('output');
