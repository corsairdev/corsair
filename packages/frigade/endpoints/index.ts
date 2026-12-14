import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Method } from '../client';
import { send } from '../client';
import type { FrigadeContext } from '../index';

function operation<
	// Resource-specific fields vary across operations. Keep the caller's
	// concrete input type in I and validate it with that operation's schema.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: Method,
	path: string,
	input: I,
	output: O,
	description: string,
	riskLevel: 'read' | 'write' | 'destructive',
	receiptStatus?: number,
) {
	const endpoint: CorsairEndpoint<
		FrigadeContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) throw new Error('Invalid Frigade ' + id + ' input');
		const response = await send(
			ctx.key,
			method,
			path,
			parsed.data,
			receiptStatus,
		);
		const result = output.safeParse(response);
		if (!result.success) throw new Error('Invalid Frigade ' + id + ' response');
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const text = z.string().min(1);
const flowType = z.enum([
	'ANNOUNCEMENT',
	'BANNER',
	'CARD',
	'CHECKLIST',
	'CUSTOM',
	'FORM',
	'SURVEY',
	'TOUR',
]);
const flow = z.object({
	id: z.int(),
	slug: text,
	name: z.string().nullish(),
	status: z.string().nullish(),
	data: z.string().nullish(),
	type: z.string().nullish(),
	version: z.number().nullish(),
	targetingLogic: z.string().nullish(),
	createdAt: z.string().nullish(),
	modifiedAt: z.string().nullish(),
});
const response = z.object({
	flowSlug: text,
	stepId: z.string().nullish(),
	actionType: text,
	createdAt: text,
});
const progress = {
	completed: z.boolean().nullish(),
	started: z.boolean().nullish(),
	skipped: z.boolean().nullish(),
	visible: z.boolean().nullish(),
	lastActionAt: z.string().nullish(),
	flowResponses: z.array(response).nullish(),
};
const state = z.object({
	eligibleFlows: z.array(
		z.object({
			flowSlug: text,
			flowName: z.string().nullish(),
			flowType: z.string().nullish(),
			version: z.number().nullish(),
			$state: z
				.object({
					...progress,
					currentStepId: z.string().nullish(),
					currentStepIndex: z.int().nullish(),
				})
				.nullish(),
			data: z
				.object({
					steps: z
						.array(
							z.object({
								id: text,
								$state: z
									.object({ ...progress, blocked: z.boolean().nullish() })
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	),
	ineligibleFlows: z.array(text),
});
const tracking = {
	// Frigade lets each customer define their own JSON property names and values.
	properties: z.record(z.string(), z.json()).optional(),
	events: z
		.array(
			z.strictObject({
				event: text,
				// Frigade lets each customer define their own JSON property names and values.
				properties: z.record(z.string(), z.json()).optional(),
			}),
		)
		.optional(),
};
const history = {
	createdAt: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	trackingEvents: z.array(z.object({ event: text })).nullish(),
};
const stateChange = z
	.strictObject({
		userId: text,
		groupId: text.optional(),
		flowSlug: text,
		stepId: text.optional(),
		data: z.string().optional(),
		actionType: z.enum([
			'STARTED_STEP',
			'COMPLETED_STEP',
			'SKIPPED_STEP',
			'NOT_STARTED_STEP',
			'STARTED_FLOW',
			'COMPLETED_FLOW',
			'SKIPPED_FLOW',
			'NOT_STARTED_FLOW',
		]),
	})
	.refine((v) => !v.actionType.endsWith('_STEP') || !!v.stepId);

const operations = {
	'flows.list': operation(
		'flows.list',
		'GET',
		'/v1/public/flows',
		z.strictObject({
			limit: z.int().positive().optional(),
			offset: z.int().nonnegative().optional(),
		}),
		z.object({
			data: z.array(flow),
			offset: z.int().nullish(),
			limit: z.int().nullish(),
		}),
		'List flows with their slugs and numeric IDs.',
		'read',
	),
	'flows.get': operation(
		'flows.get',
		'GET',
		'/v1/public/flows/{slug}',
		z.strictObject({ slug: z.string().regex(/^[a-zA-Z0-9_-]+$/) }),
		flow,
		'Read one flow by slug.',
		'read',
	),
	'flows.update': operation(
		'flows.update',
		'PUT',
		'/v1/flows/{numericFlowId}',
		z.strictObject({
			numericFlowId: z.int().positive(),
			body: z
				.strictObject({
					name: text.optional(),
					data: text.optional(),
					description: z.string().optional(),
					targetingLogic: z.string().optional(),
					type: flowType.optional(),
					active: z.boolean().optional(),
				})
				.refine((v) => Object.values(v).some((x) => x !== undefined)),
		}),
		flow,
		'Change flow content, targeting or availability.',
		'destructive',
	),
	'flows.delete': operation(
		'flows.delete',
		'DELETE',
		'/v1/flows/{numericFlowId}',
		z.strictObject({ numericFlowId: z.int().positive() }),
		z.object({ status: z.literal(204) }),
		'Delete a flow by numeric ID.',
		'destructive',
		204,
	),
	'flowStates.get': operation(
		'flowStates.get',
		'GET',
		'/v1/public/flowStates',
		z.strictObject({ userId: text, groupId: text.optional() }),
		state,
		'Read flow eligibility and progress for a user.',
		'read',
	),
	'flowStates.update': operation(
		'flowStates.update',
		'POST',
		'/v1/public/flowStates',
		z.strictObject({ body: stateChange }),
		state,
		'Record a user action on a flow or step.',
		'write',
	),
	'users.get': operation(
		'users.get',
		'GET',
		'/v1/users',
		z.strictObject({ userId: text, foreignId: text }),
		z.object({
			...history,
			userId: text,
			isGuest: z.boolean().nullish(),
			userFlowStates: z
				.array(
					z.object({
						flowSlug: text,
						flowState: text,
						flowResponses: z.array(response).nullish(),
					}),
				)
				.nullish(),
		}),
		'Look up a user and their flow history.',
		'read',
	),
	'groups.get': operation(
		'groups.get',
		'GET',
		'/v1/groups',
		z.strictObject({ groupId: text }),
		z.object({
			...history,
			groupId: text,
			name: z.string().nullish(),
			membersCount: z.int().nullish(),
		}),
		'Read a group and its membership count.',
		'read',
	),
	'users.upsert': operation(
		'users.upsert',
		'POST',
		'/v1/public/users',
		z.strictObject({
			body: z.strictObject({
				...tracking,
				userId: text,
				bootstrapFlowStates: z.boolean().optional(),
				linkGuestId: text.optional(),
			}),
		}),
		z.object({ status: z.literal(201) }),
		'Create or update a user and optionally append tracking events.',
		'destructive',
		201,
	),
	'users.delete': operation(
		'users.delete',
		'DELETE',
		'/v1/users',
		z.strictObject({ userId: text, foreignId: text.optional() }),
		z.object({ status: z.literal(200) }),
		'Delete a user by external ID.',
		'destructive',
		200,
	),
	'groups.upsert': operation(
		'groups.upsert',
		'POST',
		'/v1/public/groups',
		z.strictObject({
			body: z.strictObject({
				...tracking,
				groupId: text,
				userId: text.optional(),
			}),
		}),
		z.object({ status: z.literal(201) }),
		'Create or update a group and optionally append tracking events.',
		'destructive',
		201,
	),
	'groups.delete': operation(
		'groups.delete',
		'DELETE',
		'/v1/groups',
		z.strictObject({ groupId: text }),
		z.object({ status: z.literal(200) }),
		'Delete a group by external ID.',
		'destructive',
		200,
	),
};
export const frigadeEndpoints = {
	flows: {
		list: operations['flows.list'].endpoint,
		get: operations['flows.get'].endpoint,
		update: operations['flows.update'].endpoint,
		delete: operations['flows.delete'].endpoint,
	},
	flowStates: {
		get: operations['flowStates.get'].endpoint,
		update: operations['flowStates.update'].endpoint,
	},
	users: {
		get: operations['users.get'].endpoint,
		upsert: operations['users.upsert'].endpoint,
		delete: operations['users.delete'].endpoint,
	},
	groups: {
		get: operations['groups.get'].endpoint,
		upsert: operations['groups.upsert'].endpoint,
		delete: operations['groups.delete'].endpoint,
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
export const frigadeEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const frigadeEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const frigadeEndpointInputSchemas = project('input');
export const frigadeEndpointOutputSchemas = project('output');
