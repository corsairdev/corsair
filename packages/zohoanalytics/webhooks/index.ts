import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { ZohoAnalyticsContext } from '../index';

const idHeader = 'X-Corsair-Analytics-Webhook-Id';
const secretHeader = 'X-Corsair-Analytics-Secret';
const schema = z.record(z.string(), z.unknown());
type Event = z.infer<typeof schema>;

export function matchZohoAnalyticsTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = getHeader(request.headers, idHeader);
	return id && /^[A-Za-z0-9_-]{1,128}$/.test(id)
		? { linkType: 'webhook_id', externalId: id }
		: null;
}

export function matchZohoAnalyticsWebhook(request: RawWebhookRequest): boolean {
	return matchZohoAnalyticsTenantWebhook(request) !== null;
}

function verifySecret(
	configured: string,
	incoming: string | undefined,
): boolean {
	if (!incoming || !configured.trim()) return false;
	const digest = (value: string) => createHash('sha256').update(value).digest();
	return timingSafeEqual(digest(configured), digest(incoming));
}

function parsePayload(raw: unknown, contentType: string | undefined): unknown {
	if (typeof raw !== 'string') return raw;
	if (contentType?.startsWith('application/x-www-form-urlencoded')) {
		const form = new URLSearchParams(raw);
		return Object.fromEntries(
			Array.from(new Set(form.keys()), (key) => {
				const values = form.getAll(key);
				return [key, values.length === 1 ? values[0] : values];
			}),
		);
	}
	try {
		return JSON.parse(raw);
	} catch {
		return undefined;
	}
}

function event(): CorsairWebhook<ZohoAnalyticsContext, Event, Event> {
	return {
		match: (request) => matchZohoAnalyticsWebhook(request),
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifySecret(ctx.key, getHeader(request.headers, secretHeader))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Zoho Analytics webhook secret',
				};
			}
			const body = schema.safeParse(
				parsePayload(
					request.rawBody ?? request.payload,
					getHeader(request.headers, 'content-type'),
				),
			);
			return body.success
				? { success: true, data: body.data }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid Zoho Analytics webhook payload',
					};
		},
	};
}

export const zohoanalyticsWebhooks = { alerts: { triggered: event() } };
export const zohoanalyticsWebhookSchemas = {
	'alerts.triggered': { payload: schema, response: schema },
} satisfies RequiredPluginWebhookSchemas<typeof zohoanalyticsWebhooks>;
