import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { MuxContext } from '../index';
import { muxEventTypes } from './events';

const signatureToleranceMs = 5 * 60_000;
const envelope = z.looseObject({
	type: z.string(),
	id: z.string(),
	environment: z.looseObject({ id: z.string() }).nullish(),
	data: z.looseObject({}).nullish(),
});

type Payload = z.infer<typeof envelope>;
type Handler = CorsairWebhook<MuxContext, unknown, Payload>;
type EventType = keyof typeof muxEventTypes;

function signature(headers: RawWebhookRequest['headers']): string | undefined {
	const matches = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === 'mux-signature',
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

export function verifyMuxSignature(
	secret: string,
	header: string | undefined,
	raw: string | undefined,
	now = Date.now(),
): boolean {
	if (!secret || !header || raw === undefined) return false;
	const parts = header.split(',').map((part) => part.trim());
	const timestamps = parts.filter((part) => part.startsWith('t='));
	const timestamp =
		timestamps.length === 1 ? timestamps[0]?.slice(2) : undefined;
	if (
		!timestamp ||
		!/^\d+$/.test(timestamp) ||
		Math.abs(now - Number(timestamp) * 1_000) > signatureToleranceMs
	)
		return false;
	const digest = createHmac('sha256', secret)
		.update(timestamp)
		.update('.')
		.update(raw)
		.digest();
	return parts.some(
		(part) =>
			/^v1=[a-f0-9]{64}$/i.test(part) &&
			timingSafeEqual(digest, Buffer.from(part.slice(3), 'hex')),
	);
}

export function matchesMuxWebhook({ headers }: RawWebhookRequest): boolean {
	return signature(headers) !== undefined;
}

export function matchMuxTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!matchesMuxWebhook(request)) return null;
	const parsed = envelope.safeParse(readBodyRecord(request));
	const id = parsed.success ? parsed.data.environment?.id : undefined;
	return id ? { linkType: 'environment_id', externalId: id } : null;
}

function schemaFor(type: string) {
	return z.lazy(() => envelope.extend({ type: z.literal(type) }));
}

function handlerFor(type: string): Handler {
	const schema = schemaFor(type);
	return {
		match: (request) => readBodyRecord(request)?.type === type,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyMuxSignature(
					ctx.key,
					signature(request.headers),
					request.rawBody,
				)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Mux webhook signature',
				};
			}
			let body: unknown;
			try {
				body =
					request.rawBody === undefined
						? request.payload
						: JSON.parse(request.rawBody);
			} catch {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Mux webhook JSON',
				};
			}
			const result = schema.safeParse(body);
			if (!result.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Mux event payload',
				};
			}
			return { success: true, data: result.data };
		},
	};
}

export const muxWebhooks = {
	events: Object.fromEntries(
		Object.entries(muxEventTypes).map(([key, type]) => [key, handlerFor(type)]),
	) as Record<EventType, Handler>,
};

export const muxWebhookSchemas = Object.fromEntries(
	Object.entries(muxEventTypes).map(([key, type]) => [
		`events.${key}`,
		schemaFor(type),
	]),
);
