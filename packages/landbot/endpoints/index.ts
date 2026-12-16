import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { LandbotContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		LandbotContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.code;
			throw new Error(
				`Invalid Landbot ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Landbot ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const id = z.int().positive();
const ok = z.object({ success: z.literal(true) });
const page = {
	offset: z.int().nonnegative().optional(),
	limit: z.int().min(0).max(100).optional(),
};
const channel = z.object({
	id,
	name: z.string(),
	type: z.string(),
	active: z.boolean().nullish(),
	created_at: z.number().nullish(),
});
const customer = z.object({
	id,
	name: z.string().nullish(),
	channel_id: id.nullish(),
	last_message: z.number().nullish(),
	unread: z.boolean().nullish(),
	archived: z.boolean().nullish(),
	agent_id: z.int().nullish(),
	register_date: z.number().nullish(),
});
const message = z.object({
	url: z.string().nullish(),
	type: z.string(),
	message: z.json().optional(),
	message_datetime: z.string().nullish(),
	sender: z.string().nullish(),
	title: z.string().nullish(),
});
const widget = z.object({
	id,
	name: z.string().nullish(),
	channel_id: id.nullish(),
	language: z.string().nullish(),
	template_id: id.nullish(),
	text: z.string().nullish(),
});
const byCustomer = z.strictObject({ customer_id: id });
const byChannel = z.strictObject({ channel_id: id });

const operations = {
	'channels.list': operation(
		'channels.list',
		'GET',
		'/v1/channels/',
		z.strictObject({
			...page,
			type: z.enum(['facebook', 'apichat', 'landbot', 'whatsapi']).optional(),
			active: z.boolean().optional(),
		}),
		ok.extend({ total: z.int(), channels: z.array(channel) }),
		'List channels by type or active state.',
	),
	'channels.get': operation(
		'channels.get',
		'GET',
		'/v1/channels/{channel_id}/',
		byChannel,
		ok.extend({ channel }),
		'Get a channel without returning its token.',
	),
	'channels.listTemplates': operation(
		'channels.listTemplates',
		'GET',
		'/v1/channels/whatsapp/templates/',
		byChannel.partial(),
		ok.extend({
			templates: z.array(
				z.object({ id, params_number: z.int().nullish(), text: z.string() }),
			),
		}),
		'List WhatsApp templates for a channel.',
	),
	'customers.list': operation(
		'customers.list',
		'GET',
		'/v1/customers/',
		z.strictObject({
			...page,
			channel_id: id.optional(),
			agent_id: id.optional(),
			search_by: z.enum(['name', 'email', 'phone']).optional(),
			search: z.string().optional(),
			archived: z.boolean().optional(),
			opt_in: z.boolean().optional(),
		}),
		ok.extend({ total: z.int(), customers: z.array(customer) }),
		'Search customers by channel, agent and conversation state.',
	),
	'customers.get': operation(
		'customers.get',
		'GET',
		'/v1/customers/{customer_id}/',
		byCustomer,
		ok.extend({ customer }),
		'Get a customer and conversation status.',
	),
	'customers.listMessages': operation(
		'customers.listMessages',
		'GET',
		'/v1/customers/{customer_id}/messages/',
		byCustomer,
		ok.extend({ messages: z.array(message) }),
		'Read a conversation transcript.',
	),
	'widgets.list': operation(
		'widgets.list',
		'GET',
		'/v1/channels/{channel_id}/widgets/',
		byChannel,
		ok.extend({ widgets: z.array(widget) }),
		'List channel opt-in widgets.',
	),
	'widgets.get': operation(
		'widgets.get',
		'GET',
		'/v1/channels/{channel_id}/widgets/{widget_id}/',
		byChannel.extend({ widget_id: id }),
		ok.extend({ widget }),
		'Get one opt-in widget.',
	),
};
export const landbotEndpoints = {
	channels: {
		list: operations['channels.list'].endpoint,
		get: operations['channels.get'].endpoint,
		listTemplates: operations['channels.listTemplates'].endpoint,
	},
	customers: {
		list: operations['customers.list'].endpoint,
		get: operations['customers.get'].endpoint,
		listMessages: operations['customers.listMessages'].endpoint,
	},
	widgets: {
		list: operations['widgets.list'].endpoint,
		get: operations['widgets.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the link between an operation ID and its value.
// Each projection below keeps every ID and selects only fields from that same operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const landbotEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const landbotEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const landbotEndpointInputSchemas = project('input');
export const landbotEndpointOutputSchemas = project('output');
