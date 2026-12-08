import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { ZohoPeopleContext } from '../index';

const idHeader = 'X-Corsair-People-Webhook-Id';
const secretHeader = 'X-Corsair-People-Secret';
const schema = z.record(z.string(), z.unknown());
type Event = z.infer<typeof schema>;

export function matchZohoPeopleTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = getHeader(request.headers, idHeader);
	return id && /^[A-Za-z0-9_-]{1,128}$/.test(id)
		? { linkType: 'webhook_id', externalId: id }
		: null;
}

export function matchZohoPeopleWebhook(request: RawWebhookRequest): boolean {
	return matchZohoPeopleTenantWebhook(request) !== null;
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

function event(): CorsairWebhook<ZohoPeopleContext, Event, Event> {
	return {
		match: (request) => matchZohoPeopleWebhook(request),
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifySecret(ctx.key, getHeader(request.headers, secretHeader))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Zoho People webhook secret',
				};
			}
			const type = getHeader(request.headers, 'content-type');
			const input =
				type?.toLowerCase().startsWith('application/x-www-form-urlencoded') &&
				typeof request.payload === 'object' &&
				request.payload !== null &&
				Object.keys(request.payload).length > 0
					? request.payload
					: (request.rawBody ?? request.payload);
			const body = schema.safeParse(parsePayload(input, type));
			return body.success
				? { success: true, data: body.data }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid Zoho People webhook payload',
					};
		},
	};
}

export const zohopeopleWebhooks = { forms: { changed: event() } };
export const zohopeopleWebhookSchemas = {
	'forms.changed': { payload: schema, response: schema },
} satisfies RequiredPluginWebhookSchemas<typeof zohopeopleWebhooks>;
