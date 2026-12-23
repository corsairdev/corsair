import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { ZohoCampaignsContext } from '../index';

const eventHeader = 'X-Corsair-Campaigns-Event';
const idHeader = 'X-Corsair-Campaigns-Webhook-Id';
const secretHeader = 'X-Corsair-Campaigns-Secret';
const kinds = [
	'subscribed',
	'unsubscribed',
	'profileUpdated',
	'bounced',
	'subscriptionPreferencesChanged',
] as const;
type Kind = (typeof kinds)[number];
const schema = z.record(z.string(), z.unknown());
type Event = z.infer<typeof schema>;

export function matchZohoCampaignsTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = getHeader(request.headers, idHeader);
	return id && /^[A-Za-z0-9_-]{1,128}$/.test(id)
		? { linkType: 'webhook_id', externalId: id }
		: null;
}

export function matchZohoCampaignsWebhook(request: RawWebhookRequest): boolean {
	const kind = getHeader(request.headers, eventHeader);
	return (
		kinds.some((name) => name === kind) &&
		matchZohoCampaignsTenantWebhook(request) !== null
	);
}

function verifySecret(
	configured: string | undefined,
	incoming: string | undefined,
): boolean {
	if (!incoming || !configured?.trim()) return false;
	const digest = (value: string) => createHash('sha256').update(value).digest();
	return timingSafeEqual(digest(configured), digest(incoming));
}

function parsePayload(raw: unknown, contentType: string | undefined): unknown {
	if (typeof raw !== 'string') return raw;
	if (
		contentType?.toLowerCase().startsWith('application/x-www-form-urlencoded')
	) {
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

function event(kind: Kind): CorsairWebhook<ZohoCampaignsContext, Event, Event> {
	return {
		match: (request) =>
			matchZohoCampaignsWebhook(request) &&
			getHeader(request.headers, eventHeader) === kind,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifySecret(ctx.key, getHeader(request.headers, secretHeader))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Zoho Campaigns webhook secret',
				};
			}
			if (getHeader(request.headers, eventHeader) !== kind) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Zoho Campaigns webhook event',
				};
			}
			const contentType = getHeader(request.headers, 'content-type');
			const raw =
				contentType
					?.toLowerCase()
					.startsWith('application/x-www-form-urlencoded') &&
				typeof request.payload === 'object' &&
				request.payload !== null &&
				Object.keys(request.payload).length > 0
					? request.payload
					: (request.rawBody ?? request.payload);
			const body = schema.safeParse(parsePayload(raw, contentType));
			return body.success
				? { success: true, data: body.data }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid Zoho Campaigns webhook payload',
					};
		},
	};
}

export const zohocampaignsWebhooks = {
	contacts: {
		subscribed: event('subscribed'),
		unsubscribed: event('unsubscribed'),
		profileUpdated: event('profileUpdated'),
		bounced: event('bounced'),
		subscriptionPreferencesChanged: event('subscriptionPreferencesChanged'),
	},
};
const schemas = { payload: schema, response: schema };
export const zohocampaignsWebhookSchemas = {
	'contacts.subscribed': schemas,
	'contacts.unsubscribed': schemas,
	'contacts.profileUpdated': schemas,
	'contacts.bounced': schemas,
	'contacts.subscriptionPreferencesChanged': schemas,
} satisfies RequiredPluginWebhookSchemas<typeof zohocampaignsWebhooks>;
