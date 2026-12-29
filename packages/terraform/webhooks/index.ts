import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { TerraformContext, TerraformPluginOptions } from '../index';

// https://developer.hashicorp.com/terraform/cloud-docs/api-docs/notification-configurations/workspace
const identifier = z.string().regex(/^[a-zA-Z0-9_-]+$/);
const date = z.iso.datetime({ offset: true });
const v1 = {
	payload_version: z.union([z.literal(1), z.literal('1')]),
	notification_configuration_id: identifier,
};
const v2 = {
	payload_version: z.union([z.literal(2), z.literal('2')]),
	notification_configuration_id: identifier,
};
const runTrigger = z.enum([
	'run:created',
	'run:planning',
	'run:needs_attention',
	'run:pending_apply_approval',
	'run:cost_estimated',
	'run:policy_override_required',
	'run:policies_checked',
	'run:applying',
	'run:completed',
	'run:errored',
	'run:run_errored',
	'run:run_canceled',
	'run:policy_soft_failed',
]);
// Keep a batch together. One notification may include multiple run transitions.
const runChanged = z.object({
	...v1,
	run_id: identifier,
	workspace_id: identifier,
	run_created_at: date.optional(),
	notifications: z
		.array(
			z.object({
				trigger: runTrigger,
				trigger_type: runTrigger.nullish(),
				run_status: identifier,
				run_updated_at: date.nullish(),
			}),
		)
		.nonempty(),
});
const notificationVerification = z.object({
	...v1,
	run_id: z.null().optional(),
	notifications: z
		.array(z.object({ trigger: z.literal('verification') }))
		.nonempty(),
});
const workspaceAssessment = z.object({
	...v2,
	trigger_scope: z.literal('assessment'),
	trigger: z.enum([
		'assessment:drifted',
		'assessment:check_failure',
		'assessment:failed',
	]),
	details: z.object({
		workspace_id: identifier,
		new_assessment_result: z
			.object({
				id: identifier,
				succeeded: z.boolean().optional(),
				drifted: z.boolean().optional(),
				checks_failed: z.int().nonnegative().optional(),
				resources_drifted: z.int().nonnegative().optional(),
				created_at: date.optional(),
			})
			.nullish(),
	}),
});
const workspaceDestroyReminder = z.object({
	...v2,
	trigger_scope: z.literal('workspace'),
	trigger: z.literal('workspace:auto_destroy_reminder'),
	details: z.object({
		trigger_type: z.literal('reminder'),
		auto_destroy_at: date,
	}),
});
const workspaceDestroyResults = z.object({
	...v2,
	trigger_scope: z.literal('workspace'),
	trigger: z.literal('workspace:auto_destroy_results'),
	details: z.object({
		trigger_type: z.literal('results'),
		run_created_at: date.nullable(),
		run_status: identifier.nullable(),
		run_external_id: identifier.nullable(),
	}),
});

// The network body stays untrusted until a matching event schema parses it.
function parseBody(body: RawWebhookRequest['body']): RawWebhookRequest['body'] {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function credential(headers: RawWebhookRequest['headers']) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === 'x-tfe-notification-signature',
	);
	if (entries.length !== 1) return;
	const value = entries[0]?.[1];
	if (Array.isArray(value)) return value.length === 1 ? value[0] : undefined;
	return value;
}

function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	if (!secret?.trim() || !request.rawBody) return false;
	const value = credential(request.headers);
	if (!value || !/^[a-f0-9]{128}$/i.test(value)) return false;
	const expected = createHmac('sha512', secret)
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(value, 'hex'));
}

// A one-use handoff between the guard and this receiver. Only a fresh,
// internal request can carry verification across an asynchronous caller hook.
const verified = new WeakSet<WebhookRequest>();

function receiver<T>(
	schema: z.ZodType<T>,
): CorsairWebhook<TerraformContext, T, T> {
	return {
		// A trusted Hub delivery can omit the provider header. Untrusted deliveries
		// must authenticate before their event data is returned.
		match: (request) => schema.safeParse(parseBody(request.body)).success,
		handler: async (ctx, request) => {
			const fromHook = verified.delete(request);
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook credential',
				};
			const payload =
				fromHook || request.rawBody === undefined
					? request.payload
					: parseBody(request.rawBody);
			const result = schema.safeParse(payload);
			if (!result.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			return { success: true, data: result.data };
		},
	};
}
export const terraformWebhooks = {
	run: {
		changed: receiver(runChanged),
	},
	notification: {
		verification: receiver(notificationVerification),
	},
	workspace: {
		assessment: receiver(workspaceAssessment),
		destroyReminder: receiver(workspaceDestroyReminder),
		destroyResults: receiver(workspaceDestroyResults),
	},
};

function metadata<T extends z.ZodType>(payload: T, description: string) {
	return { description, payload, response: payload };
}
export const terraformWebhookSchemas = {
	'run.changed': metadata(
		runChanged,
		'A workspace or project delivered one or more run transitions.',
	),
	'notification.verification': metadata(
		notificationVerification,
		'HCP Terraform verified the generic notification URL.',
	),
	'workspace.assessment': metadata(
		workspaceAssessment,
		'A health assessment detected drift, failed checks or failed to run.',
	),
	'workspace.destroyReminder': metadata(
		workspaceDestroyReminder,
		'HCP Terraform scheduled a workspace destroy run.',
	),
	'workspace.destroyResults': metadata(
		workspaceDestroyResults,
		'An automatic destroy run was created or failed to start.',
	),
};

function eventName(body: RawWebhookRequest['body']) {
	const payload = parseBody(body);
	for (const [name, event] of Object.entries(terraformWebhookSchemas)) {
		if (event.payload.safeParse(payload).success) return name;
	}
	return null;
}
export function matchWebhook(request: RawWebhookRequest): boolean {
	const value = credential(request.headers);
	return !!value && eventName(request.body) !== null;
}

export const webhookContract = {
	verify,
	handshake(request, secret) {
		if (!notificationVerification.safeParse(parseBody(request.rawBody)).success)
			return null;
		return { status: verify(request, secret) ? 200 : 401 };
	},
	eventName: (request) => eventName(request.rawBody),
} as const satisfies PluginWebhookContract;

type DeliveryResult<T> = BeforeHookResult<TerraformContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<TerraformContext, T, T>,
	hooks?: {
		before?: (
			ctx: TerraformContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: TerraformContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: TerraformContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			const signingKey = ctx.key;
			const next = await before(
				{ ...ctx },
				{
					...args,
					headers: structuredClone(args.headers),
					payload: result.data,
				},
			);
			if (next.continue === false) return next;
			// Hooks can change the payload. Keep the original signed bytes, headers and Hub provenance.
			const request = { ...args, payload: next.args.payload };
			// Hub authentication does not depend on the provider signing key.
			if (args.hubVerified === true || next.ctx.key === signingKey)
				verified.add(request);
			return { ...next, args: request };
		},
	};
}

export function authenticatedHooks(
	hooks: TerraformPluginOptions['webhookHooks'],
): TerraformPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		run: {
			changed: guard(terraformWebhooks.run.changed, hooks.run?.changed),
		},
		notification: {
			verification: guard(
				terraformWebhooks.notification.verification,
				hooks.notification?.verification,
			),
		},
		workspace: {
			assessment: guard(
				terraformWebhooks.workspace.assessment,
				hooks.workspace?.assessment,
			),
			destroyReminder: guard(
				terraformWebhooks.workspace.destroyReminder,
				hooks.workspace?.destroyReminder,
			),
			destroyResults: guard(
				terraformWebhooks.workspace.destroyResults,
				hooks.workspace?.destroyResults,
			),
		},
	};
}
