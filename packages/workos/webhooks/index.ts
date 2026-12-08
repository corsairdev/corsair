import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { WorkOSContext } from '..';
import { workosEventTypes } from './events';

const signatureHeader = 'WorkOS-Signature';
const toleranceMs = 180_000;

const envelope = z.looseObject({
	object: z.literal('event').optional(),
	id: z.string().min(1),
	created_at: z.iso.datetime({ offset: true }),
	data: z.looseObject({}),
	context: z.looseObject({}).nullish(),
});

function eventSchema<const T extends string>(event: T) {
	return z.lazy(() => envelope.extend({ event: z.literal(event) }));
}

function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

export function verifyWorkOSWebhook(
	rawBody: string,
	header: string,
	key: string,
): boolean {
	if (!key) return false;
	const values = header.split(',').map((value) => value.trim());
	const timestamps = values.filter((value) => value.startsWith('t='));
	if (timestamps.length !== 1) return false;
	const timestamp = timestamps[0]?.slice(2) ?? '';
	const issued = Number(timestamp);
	if (
		!/^\d+$/.test(timestamp) ||
		!Number.isSafeInteger(issued) ||
		Math.abs(Date.now() - issued) > toleranceMs
	) {
		return false;
	}
	const expected = createHmac('sha256', key)
		.update(timestamp)
		.update('.')
		.update(rawBody)
		.digest();
	return values.some(
		(value) =>
			/^v1=[a-f0-9]{64}$/i.test(value) &&
			timingSafeEqual(expected, Buffer.from(value.slice(3), 'hex')),
	);
}

function matchesEvent(body: unknown, event: string): boolean {
	const value = decode(body);
	return (
		typeof value === 'object' &&
		value !== null &&
		'event' in value &&
		value.event === event
	);
}

type WorkOSWebhookData = z.output<typeof envelope> & { event: string };

const schemas = new Map<string, ReturnType<typeof eventSchema<string>>>();

function schemaFor(event: string) {
	const cached = schemas.get(event);
	if (cached) return cached;
	const schema = eventSchema(event);
	schemas.set(event, schema);
	return schema;
}

function makeWebhook(event: string) {
	const webhook: CorsairWebhook<WorkOSContext, unknown, WorkOSWebhookData> = {
		match: (request) => matchesEvent(request.body, event),
		handler: async (ctx, request) => {
			const header = getHeader(request.headers, signatureHeader);
			const rawBody =
				request.rawBody ??
				(typeof request.payload === 'string' ? request.payload : undefined);
			if (
				!request.hubVerified &&
				(!header ||
					rawBody === undefined ||
					!verifyWorkOSWebhook(rawBody, header, ctx.key))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid WorkOS webhook signature',
				};
			}
			const parsed = schemaFor(event).safeParse(
				decode(rawBody ?? request.payload),
			);
			return parsed.success
				? { success: true, data: parsed.data }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid WorkOS webhook payload',
					};
		},
	};
	return webhook;
}

function mapValues<const T extends Record<string, unknown>, U>(
	record: T,
	fn: (value: T[keyof T]) => U,
) {
	return Object.fromEntries(
		Object.entries(record).map(([key, value]) => [
			key,
			fn(value as T[keyof T]),
		]),
	) as { [K in keyof T]: U };
}

export const workosWebhooks = mapValues(workosEventTypes, (group) =>
	mapValues(group as Record<string, string>, makeWebhook),
);

const eventNames = Object.values(workosEventTypes).flatMap(
	(group) => Object.values(group) as string[],
);
const eventNameSet = new Set(eventNames);

export const workosWebhookSchemas = Object.fromEntries(
	Object.entries(workosEventTypes).flatMap(([group, types]) =>
		Object.entries(types).map(([action, event]) => {
			return [
				`${group}.${action}`,
				{
					get payload() {
						return schemaFor(event);
					},
					get response() {
						return schemaFor(event);
					},
					description: `WorkOS ${event} event.`,
				},
			];
		}),
	),
);

export function matchWorkOSWebhook(request: RawWebhookRequest): boolean {
	const body = decode(request.body);
	return Boolean(
		getHeader(request.headers, signatureHeader) &&
			typeof body === 'object' &&
			body !== null &&
			'event' in body &&
			typeof body.event === 'string' &&
			eventNameSet.has(body.event),
	);
}
