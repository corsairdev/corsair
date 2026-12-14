import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { DixaContext } from '../index';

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
		event('CONVERSATION_UNASSIGNED'),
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

function receiver<T>(
	action: Action,
	schema: z.ZodType<T>,
): CorsairWebhook<DixaContext, T, T> {
	return {
		// Hub can identify the plugin and remove the provider signature before routing.
		match: (request) => actionOf(request.body) === action,
		handler: async (ctx, request): Promise<WebhookResponse<T>> => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			// A parsed payload may differ from the signed bytes. Prefer those bytes.
			const body =
				request.rawBody === undefined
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
