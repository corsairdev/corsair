import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { IterableContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		IterableContext,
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
				`Invalid Iterable ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Iterable ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const id = z.int().positive();
const page = {
	page: z.int().min(1),
	pageSize: z.int().min(1).max(1000).optional(),
};
const links = {
	nextPageUrl: z.string().nullish(),
	previousPageUrl: z.string().nullish(),
};
const campaigns = {
	...page,
	sort: z
		.string()
		.regex(/^[+-]?(id|name|createdAt|updatedAt|startAt)$/)
		.optional(),
	campaignState: z
		.array(
			z.enum([
				'Draft',
				'Ready',
				'Scheduled',
				'Running',
				'Finished',
				'Starting',
				'Aborted',
				'Recurring',
				'Archived',
			]),
		)
		.nonempty()
		.optional(),
};
const campaign = z.object({
	id: z.number(),
	campaignState: z.string(),
	name: z.string(),
	messageMedium: z.string(),
	type: z.string(),
	createdAt: z.int(),
	updatedAt: z.int(),
	endedAt: z.int().nullish(),
	startAt: z.int().nullish(),
	labelIds: z.array(z.int()).nullish(),
	labels: z.array(z.string()).nullish(),
	listIds: z.array(z.int()).nullish(),
	suppressionListIds: z.array(z.int()).nullish(),
	templateId: z.number().nullish(),
	workflowId: z.number().nullish(),
	recurringCampaignId: z.number().nullish(),
	sendSize: z.number().nullish(),
});
const campaignPage = z.object({ campaigns: z.array(campaign), ...links });
const template = z.object({
	templateId: z.int(),
	messageTypeId: z.int(),
	name: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	campaignId: z.int().nullish(),
	clientTemplateId: z.string().nullish(),
});
const journey = z.object({
	id: z.number(),
	name: z.string().nullish(),
	enabled: z.boolean().nullish(),
	isArchived: z.boolean().nullish(),
	journeyType: z.string().nullish(),
	createdAt: z.int().nullish(),
	updatedAt: z.int().nullish(),
	lifetimeLimit: z.int().nullish(),
	simultaneousLimit: z.int().nullish(),
	triggerEventNames: z.array(z.string()).nullish(),
});
const messageType = z.object({
	id: z.int(),
	name: z.string(),
	channelId: z.int(),
	subscriptionPolicy: z.string(),
	createdAt: z.int(),
	updatedAt: z.int(),
	frequencyCap: z.object({ days: z.int(), messages: z.int() }).nullish(),
	rateLimitPerMinute: z.int().nullish(),
});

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
		IterableContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const result = input.safeParse(raw);
		if (!result.success) throw new Error('Invalid Iterable ' + id + ' input');
		const params: Record<string, string> = {};
		// Keep the schema-validated values intact while separating path parameters from the body.
		const fields: Record<string, unknown> = {};
		for (const [field, value] of Object.entries(result.data)) {
			if (path.includes('{' + field + '}')) {
				const part = String(value);
				if (!part || part === '.' || part === '..')
					throw new Error('Invalid Iterable ' + id + ' path');
				params[field] = part;
			} else if (value !== undefined) fields[field] = value;
		}
		const payload = Object.keys(fields).length ? fields : undefined;
		const response = await send(ctx.key, method, path, params, payload);
		const parsed = output.safeParse(response);
		if (!parsed.success)
			throw new Error('Invalid Iterable ' + id + ' response');
		return parsed.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

const listMembers = z
	.array(
		z.union([
			z.strictObject({ email: z.email() }),
			z.strictObject({
				userId: z
					.string()
					.min(1)
					.refine(
						(value) => value.trim().length > 0,
						'A user ID cannot be blank.',
					),
			}),
		]),
	)
	.nonempty();
// Report partial failures without exposing the rejected subscriber identifiers.
const listChanges = z.object({
	successCount: z.int().nonnegative(),
	failCount: z.int().nonnegative(),
});

const operations = {
	'lists.create': mutation(
		'lists.create',
		'POST',
		'/api/lists',
		z.strictObject({
			name: z.string().trim().min(1),
			description: z.string().optional(),
		}),
		z.object({ listId: id }),
		'write',
		'Create a static audience list.',
	),
	'lists.subscribe': mutation(
		'lists.subscribe',
		'POST',
		'/api/lists/subscribe',
		z.strictObject({
			listId: id,
			subscribers: listMembers,
			updateExistingUsersOnly: z.boolean().optional(),
		}),
		listChanges,
		'destructive',
		'Subscribe users to a list. This may create profiles and trigger journeys.',
	),
	'lists.unsubscribe': mutation(
		'lists.unsubscribe',
		'POST',
		'/api/lists/unsubscribe',
		z.strictObject({
			listId: id,
			subscribers: listMembers,
			campaignId: id.optional(),
		}),
		listChanges,
		'destructive',
		'Remove subscribers from a list without a channel-wide unsubscribe.',
	),
	'lists.delete': mutation(
		'lists.delete',
		'DELETE',
		'/api/lists/{listId}',
		z.strictObject({ listId: id }),
		z.object({ code: z.literal('Success'), msg: z.string() }),
		'destructive',
		'Delete a list by ID. Iterable rejects lists that are still in use.',
	),

	'campaigns.list': operation(
		'campaigns.list',
		'GET',
		'/api/campaigns',
		z.strictObject({ ...campaigns }),
		campaignPage,
		'List one page of campaign metadata, optionally filtered by state.',
	),
	'campaigns.get': operation(
		'campaigns.get',
		'GET',
		'/api/campaigns/{id}',
		z.strictObject({ id }),
		campaign,
		'Inspect one campaign and its template and list IDs.',
	),
	'campaigns.children': operation(
		'campaigns.children',
		'GET',
		'/api/campaigns/recurring/{id}/childCampaigns',
		z.strictObject({ id, ...campaigns }),
		campaignPage,
		'List sends belonging to a recurring campaign.',
	),
	'journeys.list': operation(
		'journeys.list',
		'GET',
		'/api/journeys',
		z.strictObject({
			page: z.int().min(1),
			pageSize: z.int().min(1).max(50).optional(),
			state: z.literal('Archived').optional(),
			sort: z.string().trim().min(1).optional(),
		}),
		z.object({
			journeys: z.array(journey),
			totalJourneysCount: z.int(),
			...links,
		}),
		'List active and draft journeys or select archived journeys.',
	),
	'templates.list': operation(
		'templates.list',
		'GET',
		'/api/templates',
		z.strictObject({
			...page,
			sort: z
				.string()
				.regex(/^[+-]?(id|name|createdAt|updatedAt)$/)
				.optional(),
			templateType: z
				.enum(['Base', 'Blast', 'Triggered', 'Workflow'])
				.optional(),
			messageMedium: z.enum(['Email', 'Push', 'InApp', 'SMS']).optional(),
		}),
		z.object({ templates: z.array(template), ...links }),
		'List template metadata by type and message medium.',
	),
	'templates.byClientId': operation(
		'templates.byClientId',
		'GET',
		'/api/templates/getByClientTemplateId',
		z.strictObject({ clientTemplateId: z.string().trim().min(1) }),
		z.object({
			templates: z.array(
				z.object({
					templateId: z.int(),
					campaignId: z.int().nullish(),
					locales: z.array(z.string()).nullish(),
				}),
			),
		}),
		'Find template IDs and locales by client template ID.',
	),
	'lists.list': operation(
		'lists.list',
		'GET',
		'/api/lists',
		z.strictObject({}),
		z.object({
			lists: z.array(
				z.object({
					id: z.int(),
					name: z.string(),
					createdAt: z.int(),
					listType: z.string(),
					isGlobalSuppressionEnabled: z.boolean().nullish(),
				}),
			),
		}),
		'List audience and suppression lists without member data.',
	),
	'channels.list': operation(
		'channels.list',
		'GET',
		'/api/channels',
		z.strictObject({}),
		z.object({
			channels: z.array(
				z.object({
					id: z.int(),
					name: z.string(),
					channelType: z.string(),
					messageMedium: z.string(),
				}),
			),
		}),
		'List message channels and their delivery media.',
	),
	'messageTypes.list': operation(
		'messageTypes.list',
		'GET',
		'/api/messageTypes',
		z.strictObject({}),
		z.object({ messageTypes: z.array(messageType) }),
		'Inspect subscription policies and send limits by channel.',
	),
};
export const iterableEndpoints = {
	campaigns: {
		list: operations['campaigns.list'].endpoint,
		get: operations['campaigns.get'].endpoint,
		children: operations['campaigns.children'].endpoint,
	},
	journeys: { list: operations['journeys.list'].endpoint },
	templates: {
		list: operations['templates.list'].endpoint,
		byClientId: operations['templates.byClientId'].endpoint,
	},
	lists: {
		create: operations['lists.create'].endpoint,
		subscribe: operations['lists.subscribe'].endpoint,
		unsubscribe: operations['lists.unsubscribe'].endpoint,
		delete: operations['lists.delete'].endpoint,
		list: operations['lists.list'].endpoint,
	},
	channels: { list: operations['channels.list'].endpoint },
	messageTypes: { list: operations['messageTypes.list'].endpoint },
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
export const iterableEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const iterableEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const iterableEndpointInputSchemas = project('input');
export const iterableEndpointOutputSchemas = project('output');
