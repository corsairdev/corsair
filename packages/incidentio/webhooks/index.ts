import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { IncidentIOContext } from '..';
import { eventGroups } from './events';

const envelope = z.looseObject({ event_type: z.string() });
type Payload = z.output<typeof envelope>;
const clockSkewSeconds = 300;

function parse(value: unknown) {
	try {
		return envelope.safeParse(
			typeof value === 'string' ? JSON.parse(value) : value,
		);
	} catch {
		return envelope.safeParse(undefined);
	}
}

export function verifyIncidentIOWebhook(
	headers: RawWebhookRequest['headers'],
	rawBody: string,
	secret: string,
): boolean {
	const id = getHeader(headers, 'webhook-id');
	const time = getHeader(headers, 'webhook-timestamp');
	const signature = getHeader(headers, 'webhook-signature');
	if (
		!id ||
		!time ||
		!signature ||
		!secret.startsWith('whsec_') ||
		!/^\d+$/.test(time)
	)
		return false;
	const seconds = Number(time);
	if (
		!Number.isSafeInteger(seconds) ||
		Math.abs(Date.now() / 1000 - seconds) > clockSkewSeconds
	)
		return false;
	const encoded = secret.slice(6);
	if (!/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return false;
	const key = Buffer.from(encoded, 'base64');
	if (!key.length) return false;
	const expected = createHmac('sha256', key)
		.update(`${id}.${time}.${rawBody}`)
		.digest();
	return signature.split(/\s+/).some((part) => {
		const [version, digest, extra] = part.split(',');
		if (version !== 'v1' || !digest || extra !== undefined) return false;
		const value = Buffer.from(digest, 'base64');
		return (
			value.toString('base64') === digest &&
			value.length === expected.length &&
			timingSafeEqual(value, expected)
		);
	});
}

const eventNames = new Set<string>(
	Object.values(eventGroups).flatMap((group) => Object.values(group).flat()),
);

export function matchIncidentIOWebhook(request: RawWebhookRequest): boolean {
	const event = parse(request.body);
	return Boolean(
		getHeader(request.headers, 'webhook-id') &&
			getHeader(request.headers, 'webhook-signature') &&
			event.success &&
			eventNames.has(event.data.event_type),
	);
}

function makeWebhook(
	events: readonly string[],
): CorsairWebhook<IncidentIOContext, unknown, Payload> {
	return {
		match: ({ body }) => {
			const payload = parse(body);
			return payload.success && events.includes(payload.data.event_type);
		},
		handler: async (ctx, request) => {
			const raw =
				request.rawBody ??
				(typeof request.payload === 'string' ? request.payload : undefined);
			if (
				!request.hubVerified &&
				(raw === undefined ||
					!verifyIncidentIOWebhook(request.headers, raw, ctx.key))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid incident.io webhook signature',
				};
			}
			const payload = parse(raw ?? request.payload);
			return payload.success && events.includes(payload.data.event_type)
				? { success: true, data: payload.data }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid incident.io event payload',
					};
		},
	};
}

function mapValues<const T extends Record<string, unknown>, V>(
	input: T,
	map: (value: T[keyof T]) => V,
) {
	return Object.fromEntries(
		Object.entries(input).map(([key, value]) => [
			key,
			map(value as T[keyof T]),
		]),
	) as { [K in keyof T]: V };
}

export const incidentioWebhooks = mapValues(eventGroups, (group) =>
	mapValues(group as Record<string, readonly string[]>, makeWebhook),
);

export const incidentioWebhookSchemas = Object.fromEntries(
	Object.entries(eventGroups).flatMap(([group, entries]) =>
		Object.entries(entries).map(([action, events]) => [
			`${group}.${action}`,
			{
				payload: envelope,
				response: envelope,
				description: `incident.io ${events.join(' and ')} notifications.`,
			},
		]),
	),
);
