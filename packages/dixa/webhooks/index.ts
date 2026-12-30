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
import type { DixaContext, DixaPluginOptions } from '../index';

const reference = z.object({ id: z.string().regex(/^[a-zA-Z0-9_-]{1,128}$/) });
const conversation = z.object({
	// Delivery samples use numbers, while the webhook reference allows UUIDs.
	csid: z.union([
		z.int().positive(),
		z.guid(),
		z.string().regex(/^[1-9][0-9]*$/),
	]),
	queue: reference.nullish(),
	assignee: reference.nullish(),
});
function event<T extends string>(name: T) {
	return z.object({
		event_id: z.guid(),
		event_fqn: z.literal(name),
		event_version: z.string().min(1),
		event_timestamp: z.iso.datetime({ offset: true }),
		organization: reference,
		data: z.object({ conversation }),
	});
}

function metadata<S extends z.ZodType>(schema: S, description: string) {
	return { payload: schema, response: schema, description };
}
export const dixaWebhookSchemas = {
	'conversation.created': metadata(
		event('CONVERSATION_CREATED'),
		'A conversation was created.',
	),
	'conversation.open': metadata(
		event('CONVERSATION_OPEN'),
		'A conversation was reopened.',
	),
	'conversation.closed': metadata(
		event('CONVERSATION_CLOSED'),
		'A conversation was closed.',
	),
	'conversation.enqueued': metadata(
		event('CONVERSATION_ENQUEUED'),
		'A conversation entered a queue.',
	),
	'conversation.assigned': metadata(
		event('CONVERSATION_ASSIGNED'),
		'A conversation was assigned to an agent.',
	),
	'conversation.unassigned': metadata(
		event('CONVERSATION_UNASSIGNED').extend({
			data: z.object({ conversation, agent: reference }),
		}),
		'A conversation was unassigned from an agent.',
	),
	'conversation.pending': metadata(
		event('CONVERSATION_PENDING'),
		'A conversation was put on hold.',
	),
	'conversation.pendingExpired': metadata(
		event('CONVERSATION_PENDING_EXPIRED'),
		'A conversation reached its follow-up time.',
	),
	'conversation.abandoned': metadata(
		event('CONVERSATION_ABANDONED'),
		'A conversation closed without an agent.',
	),
	'conversation.messageAdded': metadata(
		event('CONVERSATION_MESSAGE_ADDED'),
		'A conversation received a message.',
	),
	'conversation.noteAdded': metadata(
		event('CONVERSATION_NOTE_ADDED'),
		'A conversation received an internal note.',
	),
};
type Action = keyof typeof dixaWebhookSchemas;

// This input is untrusted until a delivery-specific schema validates it.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function actionOf(body: unknown): Action | null {
	const event = parseBody(body);
	if (!event || typeof event !== 'object' || !('event_fqn' in event))
		return null;
	switch (event.event_fqn) {
		case 'CONVERSATION_CREATED':
			return 'conversation.created';
		case 'CONVERSATION_OPEN':
			return 'conversation.open';
		case 'CONVERSATION_CLOSED':
			return 'conversation.closed';
		case 'CONVERSATION_ENQUEUED':
			return 'conversation.enqueued';
		case 'CONVERSATION_ASSIGNED':
			return 'conversation.assigned';
		case 'CONVERSATION_UNASSIGNED':
			return 'conversation.unassigned';
		case 'CONVERSATION_PENDING':
			return 'conversation.pending';
		case 'CONVERSATION_PENDING_EXPIRED':
			return 'conversation.pendingExpired';
		case 'CONVERSATION_ABANDONED':
			return 'conversation.abandoned';
		case 'CONVERSATION_MESSAGE_ADDED':
			return 'conversation.messageAdded';
		case 'CONVERSATION_NOTE_ADDED':
			return 'conversation.noteAdded';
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

// https://docs.dixa.io/docs/webhooks/webhooks-security
function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	if (!secret || !/^(?:[a-fA-F0-9]{2})+$/.test(secret) || !request.rawBody)
		return false;
	const signature = header(request.headers, 'x-dixa-signature');
	const parts = /^t=(\d{13}),\s*v1=([a-fA-F0-9]{64})$/.exec(signature ?? '');
	const timestamp = parts?.[1];
	const digest = parts?.[2];
	if (
		!timestamp ||
		!digest ||
		Math.abs(Date.now() - Number(timestamp)) > 300000
	)
		return false;
	const expected = createHmac('sha256', Buffer.from(secret, 'hex'))
		.update(timestamp + '.')
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(digest, 'hex'));
}

export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'x-dixa-signature') &&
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
): CorsairWebhook<DixaContext, T, T> {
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

export const dixaWebhooks = {
	conversation: {
		created: receiver(
			'conversation.created',
			dixaWebhookSchemas['conversation.created'].payload,
		),
		open: receiver(
			'conversation.open',
			dixaWebhookSchemas['conversation.open'].payload,
		),
		closed: receiver(
			'conversation.closed',
			dixaWebhookSchemas['conversation.closed'].payload,
		),
		enqueued: receiver(
			'conversation.enqueued',
			dixaWebhookSchemas['conversation.enqueued'].payload,
		),
		assigned: receiver(
			'conversation.assigned',
			dixaWebhookSchemas['conversation.assigned'].payload,
		),
		unassigned: receiver(
			'conversation.unassigned',
			dixaWebhookSchemas['conversation.unassigned'].payload,
		),
		pending: receiver(
			'conversation.pending',
			dixaWebhookSchemas['conversation.pending'].payload,
		),
		pendingExpired: receiver(
			'conversation.pendingExpired',
			dixaWebhookSchemas['conversation.pendingExpired'].payload,
		),
		abandoned: receiver(
			'conversation.abandoned',
			dixaWebhookSchemas['conversation.abandoned'].payload,
		),
		messageAdded: receiver(
			'conversation.messageAdded',
			dixaWebhookSchemas['conversation.messageAdded'].payload,
		),
		noteAdded: receiver(
			'conversation.noteAdded',
			dixaWebhookSchemas['conversation.noteAdded'].payload,
		),
	},
};

type DeliveryResult<T> = BeforeHookResult<DixaContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<DixaContext, T, T>,
	hooks?: {
		before?: (
			ctx: DixaContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: DixaContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: DixaContext, args: WebhookRequest<T>) {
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
	hooks: DixaPluginOptions['webhookHooks'],
): DixaPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		conversation: {
			created: guard(
				dixaWebhooks.conversation.created,
				hooks.conversation?.created,
			),
			open: guard(dixaWebhooks.conversation.open, hooks.conversation?.open),
			closed: guard(
				dixaWebhooks.conversation.closed,
				hooks.conversation?.closed,
			),
			enqueued: guard(
				dixaWebhooks.conversation.enqueued,
				hooks.conversation?.enqueued,
			),
			assigned: guard(
				dixaWebhooks.conversation.assigned,
				hooks.conversation?.assigned,
			),
			unassigned: guard(
				dixaWebhooks.conversation.unassigned,
				hooks.conversation?.unassigned,
			),
			pending: guard(
				dixaWebhooks.conversation.pending,
				hooks.conversation?.pending,
			),
			pendingExpired: guard(
				dixaWebhooks.conversation.pendingExpired,
				hooks.conversation?.pendingExpired,
			),
			abandoned: guard(
				dixaWebhooks.conversation.abandoned,
				hooks.conversation?.abandoned,
			),
			messageAdded: guard(
				dixaWebhooks.conversation.messageAdded,
				hooks.conversation?.messageAdded,
			),
			noteAdded: guard(
				dixaWebhooks.conversation.noteAdded,
				hooks.conversation?.noteAdded,
			),
		},
	};
}
