import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { CallRailContext } from '../index';

const identifier = z.union([z.string(), z.number()]).nullish();
const eventSchema = z.looseObject({
	id: identifier,
	resource_id: identifier,
	company_id: identifier,
	company_resource_id: identifier,
	timestamp: z.string().nullish(),
	changes: z.array(z.string()).nullish(),
});
type Event = z.output<typeof eventSchema>;
type EventKind =
	| 'call'
	| 'modified'
	| 'textReceived'
	| 'textSent'
	| 'form'
	| 'assist';

function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body) as unknown;
	} catch {
		return undefined;
	}
}

function kind(data: Event): EventKind | undefined {
	if (
		typeof data.last_interaction_type === 'string' &&
		Object.hasOwn(data, 'answers')
	)
		return 'assist';
	if (Object.hasOwn(data, 'form_data')) return 'form';
	if (
		typeof data.message_type === 'string' ||
		(Object.hasOwn(data, 'source_number') && Object.hasOwn(data, 'content'))
	) {
		return Object.hasOwn(data, 'agent') ? 'textSent' : 'textReceived';
	}
	if (data.changes) return 'modified';
	if (
		Object.hasOwn(data, 'call_type') ||
		Object.hasOwn(data, 'tracking_phone_number')
	)
		return 'call';
}

function signature(headers: RawWebhookRequest['headers']) {
	for (const [name, value] of Object.entries(headers)) {
		if (name.toLowerCase() === 'signature-256' && typeof value === 'string')
			return value;
	}
}

export function verifyCallRailSignature(
	rawBody: string,
	supplied: string,
	secret: string,
) {
	if (!secret || !/^[A-Za-z0-9+/]{43}=$/.test(supplied)) return false;
	const digest = createHmac('sha256', secret).update(rawBody).digest();
	return timingSafeEqual(Buffer.from(supplied, 'base64'), digest);
}

export function matchCallRailWebhook(request: RawWebhookRequest) {
	const data = eventSchema.safeParse(decode(request.body)).data;
	return Boolean(signature(request.headers) && data && kind(data));
}

export function matchCallRailTenant(request: RawWebhookRequest) {
	if (!matchCallRailWebhook(request)) return null;
	const data = eventSchema.safeParse(decode(request.body)).data;
	if (data?.company_id != null)
		return { linkType: 'company_id', externalId: String(data.company_id) };
	const resource = data?.company_resource_id;
	return resource == null
		? null
		: { linkType: 'company_resource_id', externalId: String(resource) };
}

const recordingData =
	/(?:recording|transcri|call[_-]?summary|call[_-]?highlights|speaker[_-]?percent|access[_-]?key)/i;

function removePrivateFields(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(removePrivateFields);
	if (value && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value)
				.filter(([key]) => !recordingData.test(key))
				.map(([key, item]) => [key, removePrivateFields(item)]),
		);
	}
	return value;
}

function reasonableTimestamp(timestamp?: string | null) {
	if (!timestamp) return true;
	// Legacy timestamps are UTC without an offset.
	const normalized = /^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(timestamp)
		? timestamp.replace(' ', 'T') + 'Z'
		: timestamp;
	const time = Date.parse(normalized);
	const now = Date.now();
	// Post-call payloads can be delayed until recording processing completes.
	return (
		Number.isFinite(time) &&
		now - time <= 24 * 60 * 60 * 1000 &&
		time - now <= 5 * 60 * 1000
	);
}

function handler(
	event: EventKind,
): CorsairWebhook<CallRailContext, unknown, Event> {
	return {
		match: (request) => {
			const data = eventSchema.safeParse(decode(request.body)).data;
			return data !== undefined && kind(data) === event;
		},
		handler: async (ctx, request) => {
			const rawBody = request.rawBody;
			const signed = signature(request.headers);
			if (
				request.hubVerified !== true &&
				(!rawBody ||
					!signed ||
					!verifyCallRailSignature(rawBody, signed, ctx.key))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid CallRail signature',
				};
			}
			const data = eventSchema.safeParse(
				decode(rawBody ?? request.payload),
			).data;
			if (!data || kind(data) !== event) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid CallRail event',
				};
			}
			if (
				request.hubVerified !== true &&
				event !== 'modified' &&
				!reasonableTimestamp(data.timestamp)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Stale CallRail delivery',
				};
			}
			return {
				success: true,
				statusCode: 200,
				data: removePrivateFields(data) as Event,
			};
		},
	};
}

export const callrailWebhooksNested = {
	calls: { received: handler('call'), modified: handler('modified') },
	messages: { received: handler('textReceived'), sent: handler('textSent') },
	forms: { submitted: handler('form') },
	assist: { completed: handler('assist') },
};

export const callrailWebhookSchemas = {
	'calls.received': {
		payload: eventSchema,
		description: 'A CallRail call lifecycle delivery.',
	},
	'calls.modified': {
		payload: eventSchema,
		description: 'A CallRail call changed after completion.',
	},
	'messages.received': {
		payload: eventSchema,
		description: 'A CallRail number received a text or MMS.',
	},
	'messages.sent': {
		payload: eventSchema,
		description: 'A CallRail number sent a text or MMS.',
	},
	'forms.submitted': {
		payload: eventSchema,
		description: 'CallRail tracked a form submission.',
	},
	'assist.completed': {
		payload: eventSchema,
		description: 'CallRail completed Convert Assist.',
	},
};
