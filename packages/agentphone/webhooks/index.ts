import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { AgentPhoneContext } from '../index';

export const AgentPhoneWebhookEventTypeSchema = z.enum([
	'agent.message',
	'agent.reaction',
	'agent.contact_shared',
	'agent.call_started',
	'agent.call_ended',
	'number.released',
]);

export type AgentPhoneWebhookEventType = z.infer<
	typeof AgentPhoneWebhookEventTypeSchema
>;

function eventSchema<
	Event extends AgentPhoneWebhookEventType,
	Data extends z.ZodType,
>(event: Event, data: Data) {
	return z.looseObject({
		event: z.literal(event),
		channel: z.string().optional(),
		timestamp: z.string(),
		agentId: z.string().nullish(),
		test: z.boolean().optional(),
		data,
	});
}

const events = {
	'agent.message': eventSchema(
		'agent.message',
		z.looseObject({
			numberId: z.string().nullish(),
			messageId: z.string().nullish(),
			conversationId: z.string().nullish(),
			message: z.string().nullish(),
			transcript: z.string().nullish(),
			from: z.string().nullish(),
			to: z.string().nullish(),
		}),
	),
	'agent.reaction': eventSchema(
		'agent.reaction',
		z.looseObject({
			messageId: z.string().nullish(),
			reactionType: z.string(),
			conversationId: z.string(),
			numberId: z.string(),
		}),
	),
	'agent.contact_shared': eventSchema(
		'agent.contact_shared',
		z.looseObject({
			address: z.string(),
			numberId: z.string(),
			displayName: z.string().nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
		}),
	),
	'agent.call_started': eventSchema(
		'agent.call_started',
		z.looseObject({
			callId: z.string(),
			startedAt: z.string(),
		}),
	),
	'agent.call_ended': eventSchema(
		'agent.call_ended',
		z.looseObject({
			callId: z.string(),
			endedAt: z.string().nullish(),
			durationSeconds: z.number().nullish(),
			transcript: z
				.array(z.looseObject({ role: z.string(), content: z.string() }))
				.nullish(),
		}),
	),
	'number.released': eventSchema(
		'number.released',
		z.looseObject({
			numberId: z.string(),
			phoneNumber: z.string(),
			// 'expired' today; a string so a new reason still reaches the handler (this event is sent once, never retried).
			reason: z.string(),
			expiresAt: z.string(),
		}),
	),
} as const;

export type AgentPhoneWebhookEvent = z.infer<
	(typeof events)[AgentPhoneWebhookEventType]
>;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

function eventName(
	request: RawWebhookRequest,
): AgentPhoneWebhookEventType | undefined {
	if (
		!header(request.headers, 'x-webhook-signature') ||
		!header(request.headers, 'x-webhook-timestamp') ||
		!header(request.headers, 'x-webhook-id')
	)
		return undefined;
	const parsed = AgentPhoneWebhookEventTypeSchema.safeParse(
		header(request.headers, 'x-webhook-event'),
	);
	return parsed.success ? parsed.data : undefined;
}

export function matchAgentPhoneWebhook(request: RawWebhookRequest): boolean {
	return eventName(request) !== undefined;
}

export function verifyAgentPhoneSignature(
	request: WebhookRequest<unknown>,
	secret: string,
	now = Date.now(),
): boolean {
	const timestamp = header(request.headers, 'x-webhook-timestamp');
	const signature = header(request.headers, 'x-webhook-signature');
	if (
		!secret ||
		!request.rawBody ||
		!timestamp ||
		!signature ||
		!/^\d{1,12}$/.test(timestamp) ||
		!/^sha256=[0-9a-f]{64}$/.test(signature)
	)
		return false;
	if (Math.abs(now - Number(timestamp) * 1000) > 300_000) return false;
	const expected = createHmac('sha256', secret)
		.update(`${timestamp}.`)
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature.slice(7), 'hex'));
}

function webhookFor<Event extends AgentPhoneWebhookEventType>(
	event: Event,
): CorsairWebhook<
	AgentPhoneContext,
	z.infer<(typeof events)[Event]>,
	z.infer<(typeof events)[Event]>
> {
	return {
		match: (request) => eventName(request) === event,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyAgentPhoneSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid AgentPhone webhook signature',
				};
			}
			try {
				if (!request.rawBody) throw new Error('Missing raw body');
				const data = events[event].parse(JSON.parse(request.rawBody));
				return { success: true, data: data as z.infer<(typeof events)[Event]> };
			} catch {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid AgentPhone webhook payload',
				};
			}
		},
	};
}

export const agentphoneWebhooksNested = {
	agents: {
		message: webhookFor('agent.message'),
		reaction: webhookFor('agent.reaction'),
		contactShared: webhookFor('agent.contact_shared'),
		callStarted: webhookFor('agent.call_started'),
		callEnded: webhookFor('agent.call_ended'),
	},
	numbers: { released: webhookFor('number.released') },
} as const;

function metadata<Event extends AgentPhoneWebhookEventType>(
	event: Event,
	description: string,
) {
	return { description, payload: events[event], response: events[event] };
}

export const agentphoneWebhookSchemas = {
	'agents.message': metadata(
		'agent.message',
		'An inbound message or a live voice transcript arrived.',
	),
	'agents.reaction': metadata(
		'agent.reaction',
		'A contact reacted to an iMessage or WhatsApp message.',
	),
	'agents.contactShared': metadata(
		'agent.contact_shared',
		'An iMessage contact shared their name.',
	),
	'agents.callStarted': metadata(
		'agent.call_started',
		'A voice call was answered.',
	),
	'agents.callEnded': metadata('agent.call_ended', 'A voice call ended.'),
	'numbers.released': metadata(
		'number.released',
		'A number reached its expiry date and was released.',
	),
} as const;
