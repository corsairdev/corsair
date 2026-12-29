import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { DailyContext } from '../index';
import { dailyEvents } from './event-types';

type Events = typeof dailyEvents;
type Type = Events[keyof Events];
const types = new Set<string>(Object.values(dailyEvents));
const probeSchema = z.object({ test: z.literal('test') });
const fields = z.object({
	type: z.string(),
	payload: z.looseObject({ domain_id: z.string().nullish() }).nullish(),
});

function decode(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value) as unknown;
	} catch {
		return undefined;
	}
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	for (const [name, value] of Object.entries(headers)) {
		if (name.toLowerCase() === key && typeof value === 'string') return value;
	}
}
function verify(request: WebhookRequest, secret: string) {
	const timestamp = header(request.headers, 'x-webhook-timestamp');
	const signature = header(request.headers, 'x-webhook-signature');
	if (
		!timestamp ||
		!/^\d+$/.test(timestamp) ||
		!signature ||
		!request.rawBody ||
		!/^[A-Za-z0-9+/]{43}=$/.test(signature) ||
		!/^[A-Za-z0-9+/]+={0,2}$/.test(secret)
	)
		return false;
	const key = Buffer.from(secret, 'base64');
	if (!key.length) return false;
	const digest = createHmac('sha256', key)
		.update(`${timestamp}.${request.rawBody}`)
		.digest();
	return timingSafeEqual(Buffer.from(signature, 'base64'), digest);
}
export function matchDailyWebhook(request: RawWebhookRequest) {
	const body = decode(request.body);
	const event = fields.safeParse(body).data;
	return Boolean(
		header(request.headers, 'x-webhook-signature') &&
			(probeSchema.safeParse(body).success || (event && types.has(event.type))),
	);
}
export function matchDailyTenant(request: RawWebhookRequest) {
	if (!matchDailyWebhook(request)) return null;
	const id = fields.safeParse(decode(request.body)).data?.payload?.domain_id;
	return id ? { linkType: 'domain_id', externalId: id } : null;
}
function schemaFor<T extends Type>(type: T) {
	return z.looseObject({
		type: z.literal(type),
		id: z.string().nullish(),
		version: z.string().nullish(),
		event_ts: z.number().nullish(),
		payload: fields.shape.payload,
	});
}
type Event<T extends Type> = z.output<ReturnType<typeof schemaFor<T>>>;
function removeMeetingContent<T>(value: T): T {
	if (Array.isArray(value))
		return value.map((entry) => removeMeetingContent(entry)) as T;
	if (value && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value)
				.filter(
					([key]) =>
						!/recording_url|download_link|transcript(?:_url|_text)?$|^(?:email|user_name|phone_number|sip_uri|hmac|destination|origin|userData|user_data)$/i.test(
							key,
						),
				)
				.map(([key, entry]) => [key, removeMeetingContent(entry)]),
		) as T;
	}
	return value;
}

function eventFor<T extends Type>(
	type: T,
): CorsairWebhook<DailyContext, unknown, Event<T>> {
	return {
		match: (request) =>
			fields.safeParse(decode(request.body)).data?.type === type,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Daily signature',
				};
			const parsed = schemaFor(type).safeParse(
				decode(request.rawBody ?? request.payload),
			);
			return parsed.success
				? {
						success: true,
						statusCode: 200,
						data: {
							...parsed.data,
							payload: removeMeetingContent(parsed.data.payload),
						},
					}
				: { success: false, statusCode: 400, error: 'Invalid Daily event' };
		},
	};
}
const probe: CorsairWebhook<DailyContext, unknown, undefined> = {
	match: (request) => probeSchema.safeParse(decode(request.body)).success,
	handler: async (ctx, request) => {
		if (request.hubVerified !== true && !verify(request, ctx.key))
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Daily signature',
			};
		return probeSchema.safeParse(decode(request.rawBody ?? request.payload))
			.success
			? { success: true, statusCode: 200 }
			: { success: false, statusCode: 400, error: 'Invalid Daily setup test' };
	},
};
export const dailyWebhooksNested = {
	events: Object.fromEntries(
		Object.entries(dailyEvents).map(([name, type]) => [name, eventFor(type)]),
	) as {
		[K in keyof Events]: CorsairWebhook<
			DailyContext,
			unknown,
			Event<Events[K]>
		>;
	},
	registration: { probe },
};
const schemas = Object.fromEntries(
	Object.entries(dailyEvents).map(([name, type]) => [
		`events.${name}`,
		{
			description: `Handle Daily ${type} events.`,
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
export const dailyWebhookSchemas = {
	...schemas,
	'registration.probe': {
		description: 'Acknowledge the signed Daily webhook setup test.',
		get payload() {
			return probeSchema;
		},
	},
};
