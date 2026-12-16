import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { stored } from '../auth';
import type { Site24x7Context } from '../index';

const alert = z.object({
	account: z.string().min(1),
	status: z.enum(['UP', 'DOWN', 'TROUBLE', 'CRITICAL']),
	monitor_name: z.string().min(1),
	monitor_type: z.string().min(1),
	alert_time: z.string().min(1),
});

function decode(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

function secretHeader(headers: RawWebhookRequest['headers']): string {
	const selected = Object.entries(headers).find(
		([key]) => key.toLowerCase() === 'x-site24x7-webhook-secret',
	)?.[1];
	return typeof selected === 'string' ? selected : '';
}

export function matchSite24x7Webhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(secretHeader(request.headers)) &&
		alert.safeParse(decode(request.body)).success
	);
}

export function matchSite24x7Tenant(request: RawWebhookRequest) {
	const result = alert.safeParse(decode(request.body));
	return result.success
		? { linkType: 'webhook_name', externalId: result.data.account }
		: null;
}

const changed: CorsairWebhook<
	Site24x7Context,
	unknown,
	z.infer<typeof alert>
> = {
	match: (request) => alert.safeParse(decode(request.body)).success,
	handler: async (ctx, request) => {
		const result = alert.safeParse(decode(request.rawBody ?? request.payload));
		if (!result.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Site24x7 alert payload',
			};
		if (request.hubVerified !== true) {
			const actual = Buffer.from(secretHeader(request.headers));
			const expected = Buffer.from(ctx.key);
			if (
				!expected.length ||
				actual.length !== expected.length ||
				!timingSafeEqual(actual, expected)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Site24x7 webhook credential',
				};
			}
		}
		const name = await stored(ctx.keys?.get_webhook_name);
		if (!name || result.data.account !== name)
			return {
				success: false,
				statusCode: 401,
				error: 'Site24x7 webhook is not linked to this account',
			};
		return { success: true, statusCode: 200, data: result.data };
	},
};

export const site24x7Webhooks = { alerts: { changed } };
export const site24x7WebhookSchemas = {
	'alerts.changed': {
		payload: alert,
		description:
			'Monitor alert status changed to up, down, trouble or critical.',
	},
} as const;
