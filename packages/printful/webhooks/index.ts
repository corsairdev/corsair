import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { printfulWebhookDataSchema } from '../endpoints/openapi-schema';
import type { InternalPrintfulPlugin, PrintfulContext } from '../index';
import { eventData } from './event-data';

type Event = keyof typeof eventData;
const events = Object.keys(eventData) as Event[];

function payloadSchema(name: Event) {
	return z.looseObject({
		type: z.literal(name),
		occurred_at: z.string(),
		retries: z.number().int().nonnegative(),
		store_id: z.number().int(),
		data: printfulWebhookDataSchema(eventData[name]),
	});
}
type Payload = z.infer<ReturnType<typeof payloadSchema>>;
const schemas = Object.fromEntries(
	events.map((name) => [name, z.lazy(() => payloadSchema(name))]),
) as Record<Event, z.ZodLazy<ReturnType<typeof payloadSchema>>>;

function signatureHeader(
	request: RawWebhookRequest | WebhookRequest,
): string | undefined {
	const value = Object.entries(request.headers).find(
		([key]) => key.toLowerCase() === 'x-pf-webhook-signature',
	)?.[1];
	return Array.isArray(value) ? value[0] : value;
}

function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function eventName(request: RawWebhookRequest): Event | undefined {
	if (!signatureHeader(request)) return undefined;
	return eventFromBody(request);
}

// Per-event routing reads the body only: Hub retries and replays drop signature headers.
function eventFromBody(request: RawWebhookRequest): Event | undefined {
	const body = parseBody(request.body);
	if (
		typeof body !== 'object' ||
		body === null ||
		!('type' in body) ||
		typeof body.type !== 'string'
	)
		return undefined;
	return Object.hasOwn(eventData, body.type) ? (body.type as Event) : undefined;
}

export function matchPrintfulTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!eventName(request)) return null;
	const value = Object.entries(request.headers).find(
		([key]) => key.toLowerCase() === 'x-pf-webhook-public-key',
	)?.[1];
	const id = Array.isArray(value) ? value[0] : value;
	return id ? { linkType: 'webhook_public_key', externalId: id } : null;
}

export function matchPrintfulWebhook(request: RawWebhookRequest): boolean {
	return eventName(request) !== undefined;
}

export function verifyPrintfulSignature(
	request: WebhookRequest,
	secret: string,
): boolean {
	const signature = signatureHeader(request);
	if (
		!request.rawBody ||
		!signature ||
		!/^[\da-f]{64}$/i.test(signature) ||
		!/^(?:[\da-f]{2})+$/i.test(secret)
	)
		return false;
	const expected = createHmac('sha256', Buffer.from(secret, 'hex'))
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

function webhookFor(
	name: Event,
): CorsairWebhook<PrintfulContext, Payload, Payload> {
	return {
		match: (request) => eventFromBody(request) === name,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyPrintfulSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Printful webhook signature',
				};
			}
			const parsed = schemas[name].safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			return parsed.success
				? { success: true, data: parsed.data }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid Printful webhook payload',
					};
		},
	};
}

export const printfulWebhooks = {
	events: Object.fromEntries(
		events.map((name) => [name, webhookFor(name)]),
	) as Record<Event, ReturnType<typeof webhookFor>>,
};

export const printfulWebhookSchemas = Object.fromEntries(
	events.map((name) => [
		`events.${name}`,
		{
			description: `Printful ${name} notification.`,
			payload: schemas[name],
			response: schemas[name],
		},
	]),
);

type Hooks = InternalPrintfulPlugin['webhookHooks'];

export function protectPrintfulWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks?.events) return hooks;
	return {
		events: Object.fromEntries(
			Object.entries(hooks.events).map(([event, hook]) => {
				const before = hook?.before;
				if (!before) return [event, hook];
				return [
					event,
					{
						...hook,
						after: hook.after?.bind(hook),
						before(ctx: PrintfulContext, request: WebhookRequest<Payload>) {
							if (
								request.hubVerified === true ||
								verifyPrintfulSignature(request, ctx.key)
							) {
								return before.call(hook, ctx, request);
							}
							return { ctx, args: request, continue: true };
						},
					},
				];
			}),
		),
	};
}
