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
import type { KapsoContext, KapsoPluginOptions } from '../index';

const identifier = z.string().min(1);

// Only operational metadata belongs in typed events. Customer content, raw
// addresses, arbitrary metadata, diagnostic text and signed URLs stay out.
const ref = z.object({ id: identifier });
const scopedIds = z.object({
	business_scoped_user_id: identifier.nullish(),
	parent_business_scoped_user_id: identifier.nullish(),
});
const contact = scopedIds.extend({
	id: identifier,
	created_at: identifier.nullish(),
	updated_at: identifier.nullish(),
	sandbox: z.boolean().nullish(),
});
const preference = z.enum(['stopped', 'resumed']);
const conversation = scopedIds.extend({
	id: identifier,
	status: identifier,
	phone_number_id: identifier.nullish(),
	last_active_at: identifier.nullish(),
	created_at: identifier.nullish(),
	updated_at: identifier.nullish(),
	kapso: z
		.object({
			thread: z
				.object({
					ownership: identifier.nullish(),
					owner_role: identifier.nullish(),
					passive: z.boolean().nullish(),
				})
				.nullish(),
			messages_count: z.int().nonnegative().nullish(),
			last_message_id: identifier.nullish(),
			last_message_type: identifier.nullish(),
			last_message_timestamp: identifier.nullish(),
			last_inbound_at: identifier.nullish(),
			last_outbound_at: identifier.nullish(),
		})
		.nullish(),
});
const delivery = z.object({
	id: identifier,
	status: identifier,
	timestamp: identifier,
	pricing: z
		.object({
			billable: z.boolean().nullish(),
			pricing_model: identifier.nullish(),
			category: identifier.nullish(),
		})
		.nullish(),
	errors: z.array(z.object({ code: z.int() })).nullish(),
});
// Keep this projection idempotent: the handler validates the before hook's output again.
const textDescriptor = z.union([
	z
		.object({ body: z.string() })
		.transform(({ body }) => ({ length: body.length })),
	z.object({ length: z.int().nonnegative() }),
]);
function messageEvent<T extends string>(status: T) {
	return z.object({
		phone_number_id: identifier,
		is_new_conversation: z.boolean().optional(),
		conversation: conversation.nullish(),
		message: z.object({
			id: identifier,
			timestamp: identifier.nullish(),
			type: identifier.nullish(),
			from_user_id: identifier.nullish(),
			from_parent_user_id: identifier.nullish(),
			to_user_id: identifier.nullish(),
			to_parent_user_id: identifier.nullish(),
			context: ref.nullish(),
			text: textDescriptor.nullish(),
			image: ref.nullish(),
			video: ref.nullish(),
			document: ref.nullish(),
			audio: ref.nullish(),
			sticker: ref.nullish(),
			reaction: z.object({ message_id: identifier }).nullish(),
			interactive: z
				.object({
					type: identifier,
					button_reply: ref.nullish(),
					list_reply: ref.nullish(),
				})
				.nullish(),
			kapso: z.object({
				status: z.literal(status),
				direction: identifier.nullish(),
				processing_status: identifier.nullish(),
				origin: identifier.nullish(),
				has_media: z.boolean().nullish(),
				passive: z.boolean().nullish(),
				media_data: z
					.object({
						content_type: identifier.nullish(),
						byte_size: z.int().nonnegative().nullish(),
					})
					.nullish(),
				statuses: z.array(delivery).nullish(),
			}),
		}),
	});
}
const source = z.object({
	provider: identifier,
	event: identifier,
	business_account_id: identifier.nullish(),
});
const setup = {
	project: ref,
	attempt_id: identifier,
	customer_setup_link_id: identifier,
};
const lifecycle = {
	project: ref,
	phone_number_id: identifier,
	connection_type: identifier.nullish(),
	source: source.nullish(),
};
const enforcement = {
	project: ref,
	business_account_id: identifier,
	phone_number_id: identifier.nullish(),
	phone_numbers: z.array(ref),
	restrictions: z
		.array(z.object({ type: identifier, expires_at: identifier.nullish() }))
		.nullish(),
	ban: z
		.object({ state: identifier, date_label: identifier.nullish() })
		.nullish(),
	source: source.nullish(),
};
const workflow = {
	project_id: identifier,
	workflow_id: identifier,
	status: identifier,
	channel: identifier.nullish(),
	whatsapp_conversation_id: identifier.nullish(),
};
const run = z.object({
	run_id: identifier,
	session_id: identifier.nullish(),
	status: identifier,
	agent: z.object({ type: identifier, id: identifier }).nullish(),
	error: z.object({ code: identifier }).nullish(),
	result: z.object({ type: identifier }).nullish(),
	created_at: identifier.nullish(),
	started_at: identifier.nullish(),
	finished_at: identifier.nullish(),
});

function metadata<S extends z.ZodType>(schema: S, description: string) {
	return { payload: schema, response: schema, description };
}
export const kapsoWebhookSchemas = {
	'message.received': metadata(
		messageEvent('received'),
		'Receive the signed whatsapp.message.received event.',
	),
	'message.sent': metadata(
		messageEvent('sent'),
		'Receive the signed whatsapp.message.sent event.',
	),
	'message.delivered': metadata(
		messageEvent('delivered'),
		'Receive the signed whatsapp.message.delivered event.',
	),
	'message.read': metadata(
		messageEvent('read'),
		'Receive the signed whatsapp.message.read event.',
	),
	'message.failed': metadata(
		messageEvent('failed'),
		'Receive the signed whatsapp.message.failed event.',
	),
	'message.notSent': metadata(
		z.object({
			phone_number_id: identifier,
			message: z.object({
				id: identifier,
				status: z.literal('not_sent'),
				retryable: z.boolean(),
				queued_at: identifier.nullish(),
				failed_at: identifier.nullish(),
				error: z
					.object({
						code: z.int(),
						meta: z.object({ code: z.int() }).nullish(),
					})
					.nullish(),
			}),
		}),
		'Receive the signed whatsapp.message.not_sent event.',
	),
	'conversation.created': metadata(
		z.object({
			phone_number_id: identifier,
			conversation: conversation.extend({ status: z.literal('active') }),
			inactivity: z.never().optional(),
		}),
		'Receive the signed whatsapp.conversation.created event.',
	),
	'conversation.ended': metadata(
		z.object({
			phone_number_id: identifier,
			conversation: conversation.extend({ status: z.literal('ended') }),
			inactivity: z.never().optional(),
		}),
		'Receive the signed whatsapp.conversation.ended event.',
	),
	'conversation.inactive': metadata(
		z.object({
			phone_number_id: identifier,
			conversation: conversation.extend({ status: z.literal('active') }),
			inactivity: z.object({ minutes: z.int().positive() }),
			since_message: z
				.object({
					id: identifier,
					whatsapp_message_id: identifier.nullish(),
					direction: identifier,
					created_at: identifier,
				})
				.nullish(),
		}),
		'Receive the signed whatsapp.conversation.inactive event.',
	),
	'contact.identityChanged': metadata(
		z.object({
			phone_number_id: identifier,
			contact,
			previous: scopedIds,
		}),
		'Receive the signed whatsapp.contact.identity_changed event.',
	),
	'contact.marketingPreferenceChanged': metadata(
		z.object({
			phone_number_id: identifier,
			contact,
			marketing_preference: z.object({
				status: preference,
				previous_status: preference.nullable(),
				occurred_at: identifier,
				sequence: z.int().nonnegative(),
			}),
		}),
		'Receive the signed whatsapp.contact.marketing_preference_changed event.',
	),
	'setupAttempt.created': metadata(
		z.object({
			event: z.literal('whatsapp.setup_attempt.created'),
			...setup,
			id: identifier,
			occurred_at: identifier,
		}),
		'Receive the signed whatsapp.setup_attempt.created event.',
	),
	'setupAttempt.finished': metadata(
		z.object({
			event: z.literal('whatsapp.setup_attempt.finished'),
			...setup,
			status: identifier,
			current_step: identifier.nullish(),
			phone_number_id: identifier.nullish(),
			failure_code: identifier.nullish(),
			blocker_codes: z.array(identifier).nullish(),
			id: identifier,
			occurred_at: identifier,
		}),
		'Receive the signed whatsapp.setup_attempt.finished event.',
	),
	'phoneNumber.offboarded': metadata(
		z.object({
			event: z.literal('whatsapp.phone_number.offboarded'),
			...lifecycle,
			disconnection: z
				.object({
					reason: identifier.nullish(),
					initiated_by: identifier.nullish(),
				})
				.nullish(),
			id: identifier,
			occurred_at: identifier,
		}),
		'Receive the signed whatsapp.phone_number.offboarded event.',
	),
	'phoneNumber.disconnected': metadata(
		z.object({
			event: z.literal('whatsapp.phone_number.disconnected'),
			...lifecycle,
			disconnection: z
				.object({
					reason: identifier.nullish(),
					initiated_by: identifier.nullish(),
				})
				.nullish(),
			id: identifier,
			occurred_at: identifier,
		}),
		'Receive the signed whatsapp.phone_number.disconnected event.',
	),
	'phoneNumber.reconnected': metadata(
		z.object({
			event: z.literal('whatsapp.phone_number.reconnected'),
			...lifecycle,
			disconnection: z
				.object({
					reason: identifier.nullish(),
					initiated_by: identifier.nullish(),
				})
				.nullish(),
			id: identifier,
			occurred_at: identifier,
		}),
		'Receive the signed whatsapp.phone_number.reconnected event.',
	),
	'account.disabled': metadata(
		z.object({
			event: z.literal('whatsapp.account.disabled'),
			...enforcement,
			id: identifier,
			occurred_at: identifier,
		}),
		'Receive the signed whatsapp.account.disabled event.',
	),
	'account.restricted': metadata(
		z.object({
			event: z.literal('whatsapp.account.restricted'),
			...enforcement,
			id: identifier,
			occurred_at: identifier,
		}),
		'Receive the signed whatsapp.account.restricted event.',
	),
	'account.reinstated': metadata(
		z.object({
			event: z.literal('whatsapp.account.reinstated'),
			...enforcement,
			id: identifier,
			occurred_at: identifier,
		}),
		'Receive the signed whatsapp.account.reinstated event.',
	),
	'account.violation': metadata(
		z.object({
			event: z.literal('whatsapp.account.violation'),
			...enforcement,
			id: identifier,
			occurred_at: identifier,
		}),
		'Receive the signed whatsapp.account.violation event.',
	),
	'workflow.executionHandoff': metadata(
		z.object({
			event: z.literal('workflow.execution.handoff'),
			...workflow,
			handoff: z.object({ source: identifier }).nullish(),
			workflow_execution_id: identifier,
			occurred_at: identifier,
		}),
		'Receive the signed workflow.execution.handoff event.',
	),
	'workflow.executionFailed': metadata(
		z.object({
			event: z.literal('workflow.execution.failed'),
			...workflow,
			handoff: z.object({ source: identifier }).nullish(),
			workflow_execution_id: identifier,
			occurred_at: identifier,
		}),
		'Receive the signed workflow.execution.failed event.',
	),
	'project.event': metadata(
		z.object({
			event: z.literal('project.event'),
			name: identifier,
			project_id: identifier,
			conversation_id: identifier.nullish(),
			// Project properties are user-defined. Only expose documented numeric
			// scores and source slugs. Other shapes should not block delivery.
			properties: z
				.object({
					score: z.number().optional().catch(undefined),
					source: z
						.string()
						.regex(/^[a-z][a-z0-9_-]{0,63}$/i)
						.optional()
						.catch(undefined),
				})
				.nullish(),
			id: identifier,
			occurred_at: identifier,
		}),
		'Receive the signed project.event event.',
	),
	'kapsoAgent.runApprovalRequired': metadata(
		z.object({
			event: z.literal('kapso_agent.run.approval_required'),
			data: run,
			id: identifier,
			created_at: identifier,
		}),
		'Receive the signed kapso_agent.run.approval_required event.',
	),
	'kapsoAgent.runCompleted': metadata(
		z.object({
			event: z.literal('kapso_agent.run.completed'),
			data: run,
			id: identifier,
			created_at: identifier,
		}),
		'Receive the signed kapso_agent.run.completed event.',
	),
	'kapsoAgent.runFailed': metadata(
		z.object({
			event: z.literal('kapso_agent.run.failed'),
			data: run,
			id: identifier,
			created_at: identifier,
		}),
		'Receive the signed kapso_agent.run.failed event.',
	),
	'kapsoAgent.runCancelled': metadata(
		z.object({
			event: z.literal('kapso_agent.run.cancelled'),
			data: run,
			id: identifier,
			created_at: identifier,
		}),
		'Receive the signed kapso_agent.run.cancelled event.',
	),
};
type Action = keyof typeof kapsoWebhookSchemas;

// The SDK accepts raw strings and parsed bodies. Neither input nor parsed JSON
// has a trusted shape until the selected event schema validates it.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

// Routing precedes schema selection, so even a primitive or malformed body can arrive.
function actionOf(body: unknown): Action | null {
	const payload = parseBody(body);
	if (!payload || typeof payload !== 'object') return null;
	// The event header is unsigned. Derive each supported route from signed fields.
	if (!('event' in payload)) {
		if (
			'standby' in payload ||
			'thread' in payload ||
			'batch' in payload ||
			('message' in payload && 'contact' in payload)
		)
			return null;
		if (
			kapsoWebhookSchemas['message.received'].payload.safeParse(payload).success
		)
			return 'message.received';
		if (kapsoWebhookSchemas['message.sent'].payload.safeParse(payload).success)
			return 'message.sent';
		if (
			kapsoWebhookSchemas['message.delivered'].payload.safeParse(payload)
				.success
		)
			return 'message.delivered';
		if (kapsoWebhookSchemas['message.read'].payload.safeParse(payload).success)
			return 'message.read';
		if (
			kapsoWebhookSchemas['message.failed'].payload.safeParse(payload).success
		)
			return 'message.failed';
		if (
			kapsoWebhookSchemas['message.notSent'].payload.safeParse(payload).success
		)
			return 'message.notSent';
		// Invalid message data must not be mistaken for a conversation.created delivery.
		if ('message' in payload) return null;
		if (
			kapsoWebhookSchemas['conversation.created'].payload.safeParse(payload)
				.success
		)
			return 'conversation.created';
		if (
			kapsoWebhookSchemas['conversation.ended'].payload.safeParse(payload)
				.success
		)
			return 'conversation.ended';
		if (
			kapsoWebhookSchemas['conversation.inactive'].payload.safeParse(payload)
				.success
		)
			return 'conversation.inactive';
		if (
			kapsoWebhookSchemas['contact.identityChanged'].payload.safeParse(payload)
				.success
		)
			return 'contact.identityChanged';
		if (
			kapsoWebhookSchemas[
				'contact.marketingPreferenceChanged'
			].payload.safeParse(payload).success
		)
			return 'contact.marketingPreferenceChanged';
		return null;
	}
	switch (payload.event) {
		case 'whatsapp.setup_attempt.created':
			return 'setupAttempt.created';
		case 'whatsapp.setup_attempt.finished':
			return 'setupAttempt.finished';
		case 'whatsapp.phone_number.offboarded':
			return 'phoneNumber.offboarded';
		case 'whatsapp.phone_number.disconnected':
			return 'phoneNumber.disconnected';
		case 'whatsapp.phone_number.reconnected':
			return 'phoneNumber.reconnected';
		case 'whatsapp.account.disabled':
			return 'account.disabled';
		case 'whatsapp.account.restricted':
			return 'account.restricted';
		case 'whatsapp.account.reinstated':
			return 'account.reinstated';
		case 'whatsapp.account.violation':
			return 'account.violation';
		case 'workflow.execution.handoff':
			return 'workflow.executionHandoff';
		case 'workflow.execution.failed':
			return 'workflow.executionFailed';
		case 'project.event':
			return 'project.event';
		case 'kapso_agent.run.approval_required':
			return 'kapsoAgent.runApprovalRequired';
		case 'kapso_agent.run.completed':
			return 'kapsoAgent.runCompleted';
		case 'kapso_agent.run.failed':
			return 'kapsoAgent.runFailed';
		case 'kapso_agent.run.cancelled':
			return 'kapsoAgent.runCancelled';
		default:
			return null;
	}
}
function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (entries.length !== 1) return;
	const value = entries[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	const signature = header(request.headers, 'x-webhook-signature');
	if (!secret?.trim() || !request.rawBody || !signature) return false;
	if (!/^[a-f0-9]{64}$/.test(signature)) return false;
	const expected = createHmac('sha256', secret)
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}
export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'x-webhook-signature') &&
		actionOf(request.body) !== null
	);
}
export const webhookContract = {
	verify,
	eventName(request) {
		return actionOf(request.rawBody);
	},
} as const satisfies PluginWebhookContract;

// A one-use handoff between the guard and this receiver. Only a fresh,
// internal request can carry verification across an asynchronous caller hook.
const verified = new WeakSet<WebhookRequest>();

function receiver<T>(
	action: Action,
	schema: z.ZodType<T>,
): CorsairWebhook<KapsoContext, T, T> {
	return {
		// Hub can identify the plugin and remove the provider signature before routing.
		match: (request) => actionOf(request.body) === action,
		handler: async (ctx, request): Promise<WebhookResponse<T>> => {
			const fromHook = verified.delete(request);
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			// A parsed payload may differ from the signed bytes. Prefer those bytes.
			const body =
				fromHook || request.rawBody === undefined
					? request.payload
					: parseBody(request.rawBody);
			const parsed = schema.safeParse(body);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			return { success: true, data: parsed.data };
		},
	};
}

export const kapsoWebhooks = {
	message: {
		received: receiver(
			'message.received',
			kapsoWebhookSchemas['message.received'].payload,
		),
		sent: receiver('message.sent', kapsoWebhookSchemas['message.sent'].payload),
		delivered: receiver(
			'message.delivered',
			kapsoWebhookSchemas['message.delivered'].payload,
		),
		read: receiver('message.read', kapsoWebhookSchemas['message.read'].payload),
		failed: receiver(
			'message.failed',
			kapsoWebhookSchemas['message.failed'].payload,
		),
		notSent: receiver(
			'message.notSent',
			kapsoWebhookSchemas['message.notSent'].payload,
		),
	},
	conversation: {
		created: receiver(
			'conversation.created',
			kapsoWebhookSchemas['conversation.created'].payload,
		),
		ended: receiver(
			'conversation.ended',
			kapsoWebhookSchemas['conversation.ended'].payload,
		),
		inactive: receiver(
			'conversation.inactive',
			kapsoWebhookSchemas['conversation.inactive'].payload,
		),
	},
	contact: {
		identityChanged: receiver(
			'contact.identityChanged',
			kapsoWebhookSchemas['contact.identityChanged'].payload,
		),
		marketingPreferenceChanged: receiver(
			'contact.marketingPreferenceChanged',
			kapsoWebhookSchemas['contact.marketingPreferenceChanged'].payload,
		),
	},
	setupAttempt: {
		created: receiver(
			'setupAttempt.created',
			kapsoWebhookSchemas['setupAttempt.created'].payload,
		),
		finished: receiver(
			'setupAttempt.finished',
			kapsoWebhookSchemas['setupAttempt.finished'].payload,
		),
	},
	phoneNumber: {
		offboarded: receiver(
			'phoneNumber.offboarded',
			kapsoWebhookSchemas['phoneNumber.offboarded'].payload,
		),
		disconnected: receiver(
			'phoneNumber.disconnected',
			kapsoWebhookSchemas['phoneNumber.disconnected'].payload,
		),
		reconnected: receiver(
			'phoneNumber.reconnected',
			kapsoWebhookSchemas['phoneNumber.reconnected'].payload,
		),
	},
	account: {
		disabled: receiver(
			'account.disabled',
			kapsoWebhookSchemas['account.disabled'].payload,
		),
		restricted: receiver(
			'account.restricted',
			kapsoWebhookSchemas['account.restricted'].payload,
		),
		reinstated: receiver(
			'account.reinstated',
			kapsoWebhookSchemas['account.reinstated'].payload,
		),
		violation: receiver(
			'account.violation',
			kapsoWebhookSchemas['account.violation'].payload,
		),
	},
	workflow: {
		executionHandoff: receiver(
			'workflow.executionHandoff',
			kapsoWebhookSchemas['workflow.executionHandoff'].payload,
		),
		executionFailed: receiver(
			'workflow.executionFailed',
			kapsoWebhookSchemas['workflow.executionFailed'].payload,
		),
	},
	project: {
		event: receiver(
			'project.event',
			kapsoWebhookSchemas['project.event'].payload,
		),
	},
	kapsoAgent: {
		runApprovalRequired: receiver(
			'kapsoAgent.runApprovalRequired',
			kapsoWebhookSchemas['kapsoAgent.runApprovalRequired'].payload,
		),
		runCompleted: receiver(
			'kapsoAgent.runCompleted',
			kapsoWebhookSchemas['kapsoAgent.runCompleted'].payload,
		),
		runFailed: receiver(
			'kapsoAgent.runFailed',
			kapsoWebhookSchemas['kapsoAgent.runFailed'].payload,
		),
		runCancelled: receiver(
			'kapsoAgent.runCancelled',
			kapsoWebhookSchemas['kapsoAgent.runCancelled'].payload,
		),
	},
};
type DeliveryResult<T> = BeforeHookResult<KapsoContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<KapsoContext, T, T>,
	hooks?: {
		before?: (
			ctx: KapsoContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: KapsoContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: KapsoContext, args: WebhookRequest<T>) {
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
	hooks: KapsoPluginOptions['webhookHooks'],
): KapsoPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		message: {
			received: guard(kapsoWebhooks.message.received, hooks.message?.received),
			sent: guard(kapsoWebhooks.message.sent, hooks.message?.sent),
			delivered: guard(
				kapsoWebhooks.message.delivered,
				hooks.message?.delivered,
			),
			read: guard(kapsoWebhooks.message.read, hooks.message?.read),
			failed: guard(kapsoWebhooks.message.failed, hooks.message?.failed),
			notSent: guard(kapsoWebhooks.message.notSent, hooks.message?.notSent),
		},
		conversation: {
			created: guard(
				kapsoWebhooks.conversation.created,
				hooks.conversation?.created,
			),
			ended: guard(kapsoWebhooks.conversation.ended, hooks.conversation?.ended),
			inactive: guard(
				kapsoWebhooks.conversation.inactive,
				hooks.conversation?.inactive,
			),
		},
		contact: {
			identityChanged: guard(
				kapsoWebhooks.contact.identityChanged,
				hooks.contact?.identityChanged,
			),
			marketingPreferenceChanged: guard(
				kapsoWebhooks.contact.marketingPreferenceChanged,
				hooks.contact?.marketingPreferenceChanged,
			),
		},
		setupAttempt: {
			created: guard(
				kapsoWebhooks.setupAttempt.created,
				hooks.setupAttempt?.created,
			),
			finished: guard(
				kapsoWebhooks.setupAttempt.finished,
				hooks.setupAttempt?.finished,
			),
		},
		phoneNumber: {
			offboarded: guard(
				kapsoWebhooks.phoneNumber.offboarded,
				hooks.phoneNumber?.offboarded,
			),
			disconnected: guard(
				kapsoWebhooks.phoneNumber.disconnected,
				hooks.phoneNumber?.disconnected,
			),
			reconnected: guard(
				kapsoWebhooks.phoneNumber.reconnected,
				hooks.phoneNumber?.reconnected,
			),
		},
		account: {
			disabled: guard(kapsoWebhooks.account.disabled, hooks.account?.disabled),
			restricted: guard(
				kapsoWebhooks.account.restricted,
				hooks.account?.restricted,
			),
			reinstated: guard(
				kapsoWebhooks.account.reinstated,
				hooks.account?.reinstated,
			),
			violation: guard(
				kapsoWebhooks.account.violation,
				hooks.account?.violation,
			),
		},
		workflow: {
			executionHandoff: guard(
				kapsoWebhooks.workflow.executionHandoff,
				hooks.workflow?.executionHandoff,
			),
			executionFailed: guard(
				kapsoWebhooks.workflow.executionFailed,
				hooks.workflow?.executionFailed,
			),
		},
		project: {
			event: guard(kapsoWebhooks.project.event, hooks.project?.event),
		},
		kapsoAgent: {
			runApprovalRequired: guard(
				kapsoWebhooks.kapsoAgent.runApprovalRequired,
				hooks.kapsoAgent?.runApprovalRequired,
			),
			runCompleted: guard(
				kapsoWebhooks.kapsoAgent.runCompleted,
				hooks.kapsoAgent?.runCompleted,
			),
			runFailed: guard(
				kapsoWebhooks.kapsoAgent.runFailed,
				hooks.kapsoAgent?.runFailed,
			),
			runCancelled: guard(
				kapsoWebhooks.kapsoAgent.runCancelled,
				hooks.kapsoAgent?.runCancelled,
			),
		},
	};
}
