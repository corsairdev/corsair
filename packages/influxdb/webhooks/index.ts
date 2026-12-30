import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { InfluxdbContext } from '../index';

// InfluxDB's built-in HTTP notification rule emits version 1 of the complete record.
const alert = z.looseObject({
	_version: z.literal(1),
	_notification_endpoint_id: z.string().regex(/^[a-f0-9]{16}$/i),
	_notification_rule_id: z.string().regex(/^[a-f0-9]{16}$/i),
	_notification_endpoint_name: z.string().nullish(),
	_notification_rule_name: z.string().nullish(),
	_check_id: z.string().nullish(),
	_level: z.string().nullish(),
	_message: z.string().nullish(),
});

export type InfluxdbNotification = z.infer<typeof alert>;

function bearer(headers: RawWebhookRequest['headers']): string | undefined {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'authorization',
	);
	if (matches.length !== 1) return undefined;
	const entry = matches[0]?.[1];
	const value =
		typeof entry === 'string'
			? entry
			: entry?.length === 1
				? entry[0]
				: undefined;
	return /^Bearer ([^\s,]+)$/i.exec(value ?? '')?.[1];
}

function notification(body: unknown): InfluxdbNotification | undefined {
	try {
		return alert.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}

export function matchInfluxdbWebhook(request: RawWebhookRequest): boolean {
	return Boolean(notification(request.body));
}

export function matchInfluxdbTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const parsed = notification(request.body);
	return parsed
		? {
				linkType: 'webhook_endpoint_id',
				externalId: parsed._notification_endpoint_id,
			}
		: null;
}

function digest(value: string): Buffer {
	return createHash('sha256').update(value).digest();
}

const received: CorsairWebhook<
	InfluxdbContext,
	InfluxdbNotification,
	InfluxdbNotification
> = {
	match: matchInfluxdbWebhook,
	handler: async (ctx, request) => {
		const token = bearer(request.headers);
		if (
			request.hubVerified !== true &&
			(!token || !ctx.key || !timingSafeEqual(digest(token), digest(ctx.key)))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid InfluxDB notification token',
			};
		}
		const payload = notification(request.rawBody ?? request.payload);
		if (!payload)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid InfluxDB notification',
			};
		if (request.hubVerified === true)
			return { success: true, statusCode: 200, data: payload };
		const configured =
			ctx.tenantId === undefined || ctx.tenantId === 'default'
				? ctx.options.webhookEndpointId
				: undefined;
		const endpoint =
			configured ??
			(await tryGetStoredKey(() => ctx.keys?.get_webhook_endpoint_id()));
		if (!endpoint || endpoint !== payload._notification_endpoint_id) {
			return {
				success: false,
				statusCode: 403,
				error: 'Unexpected InfluxDB notification endpoint',
			};
		}
		return { success: true, statusCode: 200, data: payload };
	},
};

export const influxdbWebhooksNested = { notifications: { received } };
export const influxdbWebhookSchemas = {
	'notifications.received': {
		description:
			'Receives the version 1 record from an InfluxDB HTTP notification rule.',
		payload: alert,
		response: alert,
	},
};
