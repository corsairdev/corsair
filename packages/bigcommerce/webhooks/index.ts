import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { BigCommerceContext, InternalBigCommercePlugin } from '../index';
import { arrayDataEvents, dataFields, scopes } from './scopes';

type EventName = keyof typeof scopes;
const eventNames = Object.keys(scopes) as EventName[];
const arrayPayloads = new Set<EventName>(arrayDataEvents);
const scopeNames = new Map(
	eventNames.map((name) => [scopes[name] as string, name]),
);
const fieldSchemas = {
	str: z.string(),
	int: z.number(),
	float: z.number(),
	bool: z.boolean(),
	dict: z.record(z.string(), z.unknown()),
	list: z.array(z.unknown()),
};
type FieldType = keyof typeof fieldSchemas;

function canonicalScope(scope: string): string {
	return scope.replace(/\/channel\/\d+(?=\/)/, '/channel/{channel_id}');
}

function schemaFor(name: EventName) {
	const fields: Record<string, z.ZodType> = {};
	for (const [key, types] of Object.entries(dataFields[name])) {
		const [first, ...rest] = (types as readonly FieldType[]).map(
			(type) => fieldSchemas[type],
		);
		if (first) {
			fields[key] = (rest.length ? z.union([first, ...rest]) : first).nullish();
		}
	}
	return z
		.object({
			scope: z
				.string()
				.refine((scope) => canonicalScope(scope) === scopes[name]),
			store_id: z.union([z.string(), z.number()]),
			data: arrayPayloads.has(name)
				? z.array(z.looseObject(fields))
				: z.looseObject(fields),
			hash: z.string(),
			created_at: z.number().int(),
			producer: z.string().regex(/^stores\/[a-zA-Z0-9]+$/),
		})
		.passthrough();
}

type Payload = z.infer<ReturnType<typeof schemaFor>>;

function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value) ? value.join(' ') : value;
}

function eventName(request: RawWebhookRequest): EventName | undefined {
	if (!header(request.headers, 'webhook-signature')) return undefined;
	return eventFromBody(request);
}

// Per-event routing reads the body only: Hub retries and replays drop signature headers.
function eventFromBody(request: RawWebhookRequest): EventName | undefined {
	const body = parseBody(request.body);
	if (
		typeof body !== 'object' ||
		body === null ||
		!('scope' in body) ||
		typeof body.scope !== 'string'
	)
		return undefined;
	return scopeNames.get(canonicalScope(body.scope));
}

export function matchBigCommerceTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!eventName(request)) return null;
	const body = parseBody(request.body);
	if (
		typeof body !== 'object' ||
		body === null ||
		!('producer' in body) ||
		typeof body.producer !== 'string'
	)
		return null;
	const store = /^stores\/([a-zA-Z0-9]+)$/.exec(body.producer)?.[1];
	return store ? { linkType: 'store_hash', externalId: store } : null;
}

export function matchBigCommerceWebhook(request: RawWebhookRequest): boolean {
	return eventName(request) !== undefined;
}

/** BigCommerce encodes the API account's raw client secret for Standard Webhooks. */
export function verifyBigCommerceSignature(
	request: WebhookRequest,
	secret: string,
	now = Date.now(),
): boolean {
	const id = header(request.headers, 'webhook-id');
	const timestamp = header(request.headers, 'webhook-timestamp');
	const signatures = header(request.headers, 'webhook-signature');
	if (
		!secret ||
		!id ||
		!timestamp ||
		!signatures ||
		!request.rawBody ||
		!/^\d+$/.test(timestamp)
	)
		return false;
	if (Math.abs(now - Number(timestamp) * 1000) > 300_000) return false;
	const digest = createHmac('sha256', secret)
		.update(`${id}.${timestamp}.${request.rawBody}`)
		.digest();

	return signatures.split(/\s+/).some((entry) => {
		const match = /^v1,([a-zA-Z0-9+/]{43}=)$/.exec(entry);
		if (!match?.[1]) return false;
		const signature = Buffer.from(match[1], 'base64');
		return (
			signature.length === digest.length && timingSafeEqual(signature, digest)
		);
	});
}

function webhookFor(
	name: EventName,
): CorsairWebhook<BigCommerceContext, Payload, Payload> {
	const schema = schemas[name];
	return {
		match: (request) => eventFromBody(request) === name,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyBigCommerceSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid BigCommerce webhook signature',
				};
			}
			const parsed = schema.safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid BigCommerce webhook payload',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}

const schemas = Object.fromEntries(
	eventNames.map((name) => [name, z.lazy(() => schemaFor(name))]),
) as Record<EventName, z.ZodLazy<ReturnType<typeof schemaFor>>>;
export const bigcommerceWebhooks = {
	events: Object.fromEntries(
		eventNames.map((name) => [name, webhookFor(name)]),
	) as Record<EventName, ReturnType<typeof webhookFor>>,
};

export const bigcommerceWebhookSchemas = Object.fromEntries(
	eventNames.map((name) => [
		`events.${name}`,
		{
			description: `BigCommerce webhook for ${scopes[name]}.`,
			payload: schemas[name],
			response: schemas[name],
		},
	]),
);

type Hooks = InternalBigCommercePlugin['webhookHooks'];

export function protectBigCommerceWebhookHooks(hooks: Hooks): Hooks {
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
						before(ctx: BigCommerceContext, request: WebhookRequest<Payload>) {
							if (
								request.hubVerified === true ||
								verifyBigCommerceSignature(request, ctx.key)
							) {
								return before(ctx, request);
							}
							return { ctx, args: request, continue: true };
						},
					},
				];
			}),
		),
	};
}
