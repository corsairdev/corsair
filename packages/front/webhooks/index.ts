import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { FrontContext } from '../index';

export const frontEvents = {
	inboundReceived: 'inbound_received',
	conversationMoved: 'conversation_moved',
	outboundSent: 'outbound_sent',
	messageDeliveryFailed: 'message_delivery_failed',
	conversationArchived: 'conversation_archived',
	conversationReopened: 'conversation_reopened',
	conversationDeleted: 'conversation_deleted',
	conversationRestored: 'conversation_restored',
	conversationSnoozed: 'conversation_snoozed',
	conversationSnoozeExpired: 'conversation_snooze_expired',
	commentAdded: 'new_comment_added',
	assigneeChanged: 'assignee_changed',
	tagAdded: 'tag_added',
	tagRemoved: 'tag_removed',
	linkAdded: 'link_added',
	linkRemoved: 'link_removed',
} as const;

type Events = typeof frontEvents;
type EventName = Events[keyof Events];

const signatureHeader = 'x-front-signature';
const challengeHeader = 'x-front-challenge';
const timestampHeader = 'x-front-request-timestamp';

function header(headers: RawWebhookRequest['headers'], key: string) {
	for (const [name, value] of Object.entries(headers)) {
		if (name.toLowerCase() === key && typeof value === 'string') return value;
	}
}

function decode(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return value;
	}
}

const authorization = z.looseObject({ id: z.string() });
const eventType = z.object({
	type: z.string(),
	authorization: authorization.nullish(),
});

function schemaFor<T extends EventName>(type: T) {
	return z.looseObject({
		type: z.literal(type),
		authorization: authorization.nullish(),
		payload: z.record(z.string(), z.unknown()).nullish(),
	});
}

type Event<T extends EventName> = z.output<ReturnType<typeof schemaFor<T>>>;

// Per-event routing never reads the signature: Hub retries and replays drop
// signature headers. The plugin matcher below still requires it.
function matchesChallenge(request: RawWebhookRequest) {
	return (
		Boolean(header(request.headers, challengeHeader)) &&
		eventType.safeParse(decode(request.body)).data?.type === 'sync'
	);
}

export function matchFrontWebhook(request: RawWebhookRequest) {
	if (
		header(request.headers, signatureHeader) &&
		matchesChallenge(request)
	)
		return true;
	const result = eventType.safeParse(decode(request.body));
	return (
		Boolean(header(request.headers, signatureHeader)) &&
		result.success &&
		Object.values(frontEvents).some((type) => type === result.data.type)
	);
}

export function matchFrontTenant(request: RawWebhookRequest) {
	const result = eventType.safeParse(decode(request.body));
	const company = result.success ? result.data.authorization?.id : undefined;
	return company ? { linkType: 'company_id', externalId: company } : null;
}

function verify(request: WebhookRequest, secret: string) {
	const signature = header(request.headers, signatureHeader);
	const timestamp = header(request.headers, timestampHeader);
	if (
		!signature ||
		!timestamp ||
		!secret ||
		request.rawBody === undefined ||
		!/^\d+$/.test(timestamp) ||
		!/^[A-Za-z0-9+/]{43}=$/.test(signature)
	)
		return false;
	const timestampMs = Number(timestamp);
	if (
		!Number.isSafeInteger(timestampMs) ||
		Math.abs(Date.now() - timestampMs) > 300_000
	)
		return false;
	const digest = createHmac('sha256', secret)
		.update(timestamp)
		.update(':')
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(digest, Buffer.from(signature, 'base64'));
}

function handlerFor<T extends EventName>(
	type: T,
): CorsairWebhook<FrontContext, unknown, Event<T>> {
	let schema: ReturnType<typeof schemaFor<T>> | undefined;
	return {
		match: (request) =>
			eventType.safeParse(decode(request.body)).data?.type === type,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Front signature',
				};
			}
			const event = (schema ??= schemaFor(type)).safeParse(
				decode(request.rawBody ?? request.payload),
			);
			return event.success
				? { success: true, data: event.data }
				: { success: false, statusCode: 400, error: 'Invalid Front event' };
		},
	};
}

const challenge: CorsairWebhook<FrontContext, unknown, undefined> = {
	match: matchesChallenge,
	handler: async (ctx, request) => {
		if (request.hubVerified !== true && !verify(request, ctx.key)) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Front signature',
			};
		}
		const value = header(request.headers, challengeHeader);
		const payload = decode(request.rawBody ?? request.payload);
		if (!value || eventType.safeParse(payload).data?.type !== 'sync') {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Front challenge',
			};
		}
		return {
			success: true,
			statusCode: 200,
			returnToSender: { challenge: value },
		};
	},
};

export const frontWebhooksNested = {
	events: Object.fromEntries(
		Object.entries(frontEvents).map(([name, type]) => [name, handlerFor(type)]),
	) as {
		[K in keyof Events]: CorsairWebhook<
			FrontContext,
			unknown,
			Event<Events[K]>
		>;
	},
	registration: { challenge },
};

const eventSchemas = Object.fromEntries(
	Object.entries(frontEvents).map(([name, type]) => [
		`events.${name}`,
		{
			description: `Front webhook for ${type}.`,
			get payload() {
				return schemaFor(type);
			},
		},
	]),
) as unknown as {
	[K in keyof Events as `events.${K}`]: {
		description: string;
		payload: z.ZodType<Event<Events[K]>>;
	};
};

export const frontWebhookSchemas = {
	...eventSchemas,
	'registration.challenge': {
		description: 'Return the verified Front application challenge.',
		get payload() {
			return z.undefined();
		},
	},
};
