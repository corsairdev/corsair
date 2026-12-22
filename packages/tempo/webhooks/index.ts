import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storedKey } from '../client';
import type { TempoContext } from '../index';
import { maskOutput } from '../privacy';
import { eventTypes } from './event-types';

const envelope = z.looseObject({
	eventId: z.guid(),
	eventType: z.string().min(1),
	payload: z.looseObject({}),
});
const payload = envelope.extend({ eventType: z.enum(eventTypes) });

function header(headers: RawWebhookRequest['headers'], name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = found.length === 1 ? found[0]?.[1] : undefined;
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

function parse(raw: unknown): unknown {
	if (typeof raw !== 'string') return raw;
	try {
		return JSON.parse(raw);
	} catch {
		return undefined;
	}
}

/** Tempo computes the hex SHA-256 HMAC over the raw body followed by the timestamp. */
export function verifyTempoSignature(
	raw: string,
	timestamp: string,
	signingHeader: string,
	secret: string,
) {
	if (
		!secret ||
		!/^[0-9a-f]{64}$/i.test(signingHeader) ||
		!Number.isFinite(Date.parse(timestamp))
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(raw)
		.update(timestamp)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signingHeader, 'hex'));
}

function signingSecrets(value: string) {
	if (!value || value.length > 131_072) return [];
	if (!value.startsWith('[')) return [value];
	const parsed = z
		.array(z.string().min(1).max(512))
		.max(128)
		.safeParse(parse(value));
	return parsed.success ? parsed.data : [];
}

export function matchTempoTenant(request: RawWebhookRequest) {
	const externalId = header(request.headers, 'tempo-tenant-id');
	return externalId ? { linkType: 'webhook_tenant_id', externalId } : null;
}

export function matchTempoWebhook(request: RawWebhookRequest) {
	return (
		Boolean(header(request.headers, 'tempo-signature')) &&
		envelope.safeParse(parse(request.body)).success
	);
}

/** The initial GET is the one delivery Tempo requires an echo in text/plain. */
export function tempoSubscriptionChallenge(randomString: string): Response {
	return new Response(randomString, {
		status: 200,
		headers: { 'Content-Type': 'text/plain' },
	});
}

const receive: CorsairWebhook<
	TempoContext,
	unknown,
	z.output<typeof payload>
> = {
	match: ({ body }) => envelope.safeParse(parse(body)).success,
	handler: async (ctx, request) => {
		const raw =
			request.rawBody ??
			(typeof request.payload === 'string' ? request.payload : undefined);
		const event = envelope.safeParse(parse(raw ?? request.payload));
		if (!event.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Tempo event payload',
			};
		const expectedTenant =
			(await storedKey(() => ctx.keys?.get_webhook_tenant_id())) ??
			((ctx.tenantId ?? 'default') === 'default'
				? ctx.options.webhookTenantId
				: undefined);
		if (
			!expectedTenant ||
			header(request.headers, 'tempo-tenant-id') !== expectedTenant
		)
			return {
				success: false,
				statusCode: 403,
				error: 'Tempo tenant is not linked to this connection',
			};
		const secrets = signingSecrets(ctx.key);
		if (request.hubVerified !== true) {
			const timestamp = header(request.headers, 'tempo-timestamp');
			const digest = header(request.headers, 'tempo-signature');
			if (
				!raw ||
				!timestamp ||
				!digest ||
				!secrets.some((secret) =>
					verifyTempoSignature(raw, timestamp, digest, secret),
				)
			)
				return {
					success: false,
					statusCode: 403,
					error: 'Invalid Tempo webhook signature',
				};
		}
		const masked = secrets.reduce<unknown>(
			(data, secret) => maskOutput(data, secret, true),
			maskOutput(event.data, '', true),
		);
		const validated = payload.safeParse(masked);
		if (!validated.success)
			return {
				success: false,
				statusCode: 200,
				error: 'Unhandled Tempo event type',
			};
		return { success: true, data: validated.data };
	},
};
export const tempoWebhooks = { events: { receive } };
export const tempoWebhookSchemas = {
	'events.receive': {
		payload,
		description:
			'Receive signed Tempo worklog, team, workload, holiday and plan notifications.',
	},
};
