import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader, readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { CrispContext } from './index';
import { crispEventFields, crispEvents } from './webhook-events';

export function hasCrispSignature(request: RawWebhookRequest): boolean {
	return Boolean(getHeader(request.headers, 'x-crisp-signature'));
}

export function matchCrispTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = readBodyRecord(request)?.website_id;
	return typeof id === 'string' && id.length > 0
		? { linkType: 'website_id', externalId: id }
		: null;
}

export function verifyCrispHook(
	secret: string,
	timestamp: string,
	signature: string,
	payload: unknown,
): boolean {
	if (!secret || !/^\d+$/.test(timestamp) || !/^[a-f0-9]{64}$/i.test(signature))
		return false;
	const trace = `[${timestamp};${JSON.stringify(payload)}]`;
	const expected = createHmac('sha256', secret).update(trace).digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

type EventName = keyof typeof crispEvents;
type CrispEventPayload = {
	event: string;
	website_id: string;
	timestamp?: number | null;
	data?: Record<string, unknown> | null;
	[key: string]: unknown;
};

function eventField(type: string) {
	switch (type) {
		case 'message-content':
			return z.union([z.string(), z.record(z.string(), z.unknown())]);
		case 'string':
			return z.string();
		case 'boolean':
			return z.boolean();
		case 'number':
			return z.number();
		case 'array':
			return z.array(z.unknown());
		case 'object':
			return z.record(z.string(), z.unknown());
		default:
			return z.unknown();
	}
}

function eventSchema(event: EventName) {
	return z.lazy(() =>
		z
			.object({
				event: z.literal(crispEvents[event]),
				website_id: z.string().min(1),
				timestamp: z.number().nullish(),
				data: z
					.object(
						Object.fromEntries(
							Object.entries(crispEventFields[event]).map(([key, type]) => [
								key,
								eventField(type).nullish(),
							]),
						),
					)
					.passthrough()
					.nullish(),
			})
			.passthrough(),
	);
}

function webhookFor(
	event: EventName,
): CorsairWebhook<CrispContext, CrispEventPayload, CrispEventPayload> {
	const schema = eventSchema(event);
	return {
		match: (request) => readBodyRecord(request)?.event === crispEvents[event],
		handler: async (ctx, request) => {
			const timestamp = getHeader(request.headers, 'x-crisp-request-timestamp');
			const signature = getHeader(request.headers, 'x-crisp-signature');
			if (
				!request.hubVerified &&
				(!timestamp ||
					!signature ||
					!verifyCrispHook(ctx.key, timestamp, signature, request.payload))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Crisp hook signature',
				};
			}
			const parsed = schema.safeParse(request.payload);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Crisp webhook field ${parsed.error.issues[0]?.path.join('.') || 'payload'}`,
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}

const names = Object.keys(crispEvents) as EventName[];
export const crispWebhooks = Object.fromEntries(
	names.map((name) => [name, webhookFor(name)]),
) as Record<
	EventName,
	CorsairWebhook<CrispContext, CrispEventPayload, CrispEventPayload>
>;

export const crispWebhookSchemas = Object.fromEntries(
	names.map((name) => [
		name,
		{
			description: `Crisp ${crispEvents[name]} delivery.`,
			payload: eventSchema(name),
		},
	]),
) as Record<
	EventName,
	{ description: string; payload: ReturnType<typeof eventSchema> }
>;
