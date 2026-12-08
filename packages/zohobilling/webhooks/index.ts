import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { ZohoBillingContext } from '../index';

const header = 'X-Zoho-Webhook-Signature';
const schema = z.record(z.string(), z.unknown());
type Event = z.infer<typeof schema>;

export function billingSignatureInput(
	rawBody: string,
	query: RawWebhookRequest['query'],
): string | undefined {
	const pairs = Object.entries(query ?? {}).sort(([left], [right]) =>
		left < right ? -1 : left > right ? 1 : 0,
	);
	if (pairs.some(([, value]) => Array.isArray(value))) return undefined;
	return (
		pairs
			.map(([key, value]) => (value === undefined ? '' : key + value))
			.join('') + rawBody
	);
}

export function verifyZohoBillingWebhook(
	request: Pick<WebhookRequest, 'headers' | 'rawBody' | 'query'>,
	secret: string | undefined,
): boolean {
	const value = getHeader(request.headers, header);
	if (!value || !secret?.trim() || request.rawBody === undefined) return false;
	const content = billingSignatureInput(request.rawBody, request.query);
	if (content === undefined) return false;
	const encoding = /^[a-f0-9]{64}$/i.test(value)
		? 'hex'
		: /^[A-Za-z0-9+/]{43}=$/.test(value)
			? 'base64'
			: undefined;
	if (!encoding) return false;
	return timingSafeEqual(
		createHmac('sha256', secret).update(content, 'utf8').digest(),
		Buffer.from(value, encoding),
	);
}

export function matchZohoBillingTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = request.query?.organization_id;
	return typeof id === 'string' && /^[0-9]+$/.test(id)
		? { linkType: 'organization_id', externalId: id }
		: null;
}

export function matchZohoBillingWebhook(request: RawWebhookRequest): boolean {
	return (
		getHeader(request.headers, header) !== undefined &&
		matchZohoBillingTenantWebhook(request) !== null
	);
}

function parse(raw: unknown): unknown {
	if (typeof raw !== 'string') return raw;
	try {
		return JSON.parse(raw);
	} catch {
		return undefined;
	}
}

const triggered: CorsairWebhook<ZohoBillingContext, Event, Event> = {
	match: (request) => schema.safeParse(parse(request.body)).success,
	handler: async (ctx, request) => {
		if (
			request.hubVerified !== true &&
			!verifyZohoBillingWebhook(request, ctx.key)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Zoho Billing webhook signature',
			};
		}
		const payload = schema.safeParse(parse(request.rawBody ?? request.payload));
		return payload.success
			? { success: true, data: payload.data }
			: {
					success: false,
					statusCode: 400,
					error: 'Invalid Zoho Billing webhook JSON',
				};
	},
};
export const zohobillingWebhooks = { workflows: { triggered } };
export const zohobillingWebhookSchemas = {
	'workflows.triggered': { payload: schema, response: schema },
} satisfies RequiredPluginWebhookSchemas<typeof zohobillingWebhooks>;
