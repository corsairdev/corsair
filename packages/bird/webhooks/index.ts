import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { BirdContext } from '../index';
import { birdEvents } from './event-types';

type Events = typeof birdEvents;
type EventType = Events[keyof Events];
const eventNames = new Set<string>(Object.values(birdEvents));
const fields = z.object({
	type: z.string(),
	test: z.boolean().nullish(),
	data: z
		.looseObject({
			workspace_id: z.string().nullish(),
		})
		.nullish(),
});

function header(headers: RawWebhookRequest['headers'], key: string) {
	for (const [name, value] of Object.entries(headers)) {
		if (name.toLowerCase() === key && typeof value === 'string') return value;
	}
}
function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body) as unknown;
	} catch {
		return undefined;
	}
}

export function matchBirdWebhook(request: RawWebhookRequest) {
	const found = fields.safeParse(decode(request.body)).data;
	return Boolean(
		found &&
			eventNames.has(found.type) &&
			header(request.headers, 'webhook-signature'),
	);
}
export function matchBirdTenant(request: RawWebhookRequest) {
	if (!matchBirdWebhook(request)) return null;
	const id = fields.safeParse(decode(request.body)).data?.data?.workspace_id;
	return id ? { linkType: 'workspace_id', externalId: id } : null;
}
function verify(request: WebhookRequest, secret: string) {
	const id = header(request.headers, 'webhook-id');
	const timestamp = header(request.headers, 'webhook-timestamp');
	const value = header(request.headers, 'webhook-signature');
	if (
		!id ||
		!timestamp ||
		!value ||
		!request.rawBody ||
		!/^\d+$/.test(timestamp) ||
		Math.abs(Date.now() / 1000 - Number(timestamp)) > 300 ||
		!/^whsec_[A-Za-z0-9+/]+={0,2}$/.test(secret)
	)
		return false;
	const key = Buffer.from(secret.slice(6), 'base64');
	if (!key.length) return false;
	const digest = createHmac('sha256', key)
		.update(`${id}.${timestamp}.${request.rawBody}`)
		.digest();
	return value.split(/\s+/).some((entry) => {
		if (!/^v1,[A-Za-z0-9+/]{43}=$/.test(entry)) return false;
		return timingSafeEqual(Buffer.from(entry.slice(3), 'base64'), digest);
	});
}
function schemaFor<T extends EventType>(type: T) {
	return z.looseObject({
		type: z.literal(type),
		timestamp: z.string().nullish(),
		data: fields.shape.data,
	});
}
type Event<T extends EventType> = z.output<ReturnType<typeof schemaFor<T>>>;
function removeContactData<T>(value: T): T {
	if (Array.isArray(value))
		return value.map((entry) => removeContactData(entry)) as T;
	if (value && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value)
				.filter(
					([key]) =>
						!/^(?:e-?mail|email_address|(?:from|to)_address|recipient|sender|handle|phone_number|contact|recording_url|transcript|content|body)$/i.test(
							key,
						),
				)
				.map(([key, entry]) => [key, removeContactData(entry)]),
		) as T;
	}
	return value;
}

function eventFor<T extends EventType>(
	type: T,
): CorsairWebhook<BirdContext, unknown, Event<T>> {
	return {
		match: (request) => {
			const value = fields.safeParse(decode(request.body)).data;
			return value?.type === type && value.test !== true;
		},
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Bird signature',
				};
			const value = decode(request.rawBody ?? request.payload);
			const parsed = schemaFor(type).safeParse(value);
			if (!parsed.success || fields.safeParse(value).data?.test === true)
				return { success: false, statusCode: 400, error: 'Invalid Bird event' };
			const event = removeContactData(parsed.data);
			if (event.data && type.startsWith('verify.attempt.')) {
				const { address: _address, ...data } = event.data;
				return { success: true, statusCode: 200, data: { ...event, data } };
			}
			if (event.data && type.startsWith('sms.')) {
				const { to: _to, from: _from, ...data } = event.data;
				return { success: true, statusCode: 200, data: { ...event, data } };
			}
			return { success: true, statusCode: 200, data: event };
		},
	};
}
const probe: CorsairWebhook<BirdContext, unknown, undefined> = {
	match: (req) => fields.safeParse(decode(req.body)).data?.test === true,
	handler: async (ctx, request) => {
		if (request.hubVerified !== true && !verify(request, ctx.key))
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Bird signature',
			};
		const data = fields.safeParse(
			decode(request.rawBody ?? request.payload),
		).data;
		return data?.test === true && eventNames.has(data.type)
			? { success: true, statusCode: 200 }
			: { success: false, statusCode: 400, error: 'Invalid Bird test event' };
	},
};
export const birdWebhooksNested = {
	events: Object.fromEntries(
		Object.entries(birdEvents).map(([name, type]) => [name, eventFor(type)]),
	) as {
		[K in keyof Events]: CorsairWebhook<BirdContext, unknown, Event<Events[K]>>;
	},
	registration: { probe },
};
const schemas = Object.fromEntries(
	Object.entries(birdEvents).map(([name, type]) => [
		`events.${name}`,
		{
			description: `Handle Bird ${type} events.`,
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
export const birdWebhookSchemas = {
	...schemas,
	'registration.probe': {
		description: 'Acknowledge the signed Bird test event.',
		get payload() {
			return fields.extend({ test: z.literal(true) });
		},
	},
};
