import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader, logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import type { ZohoMeetingContext } from '../index';

const signatureHeader = 'x-webinar-signature';

// Workflow authors choose the event fields included in the body.
export const workflowPayloadSchema = z.record(z.string(), z.json());
type WorkflowPayload = z.infer<typeof workflowPayloadSchema>;

export function matchesWebinarWorkflow(request: RawWebhookRequest): boolean {
	return Boolean(getHeader(request.headers, signatureHeader));
}

function parsePayload(
	body: unknown,
	headers: RawWebhookRequest['headers'],
): unknown {
	if (typeof body !== 'string') return body;
	const mediaType = getHeader(headers, 'content-type')
		?.split(';')[0]
		?.trim()
		.toLowerCase();
	if (mediaType === 'application/x-www-form-urlencoded') {
		return Object.fromEntries(new URLSearchParams(body));
	}
	if (mediaType === 'application/json') {
		try {
			return JSON.parse(body);
		} catch {
			return undefined;
		}
	}
	return undefined;
}

export function matchWebinarTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const payload = workflowPayloadSchema.safeParse(
		parsePayload(request.body, request.headers),
	);
	const id = payload.data?.webinarId;
	return (typeof id === 'string' ||
		(typeof id === 'number' && Number.isSafeInteger(id))) &&
		/^\d+$/.test(String(id))
		? { linkType: 'webinar_id', externalId: String(id) }
		: null;
}

export const workflowEvent: CorsairWebhook<
	ZohoMeetingContext,
	WorkflowPayload,
	WorkflowPayload
> = {
	match: matchesWebinarWorkflow,
	handler: async (ctx, request) => {
		const signature = getHeader(request.headers, signatureHeader)?.trim();
		const raw = request.rawBody;
		if (!raw)
			return {
				success: false,
				statusCode: 400,
				error: 'Webhook body required',
			};
		if (request.hubVerified !== true) {
			if (!ctx.key || !signature || !/^[0-9a-f]{64}$/i.test(signature)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Webhook signature required',
				};
			}
			const expected = createHmac('sha256', ctx.key).update(raw).digest();
			if (!timingSafeEqual(expected, Buffer.from(signature, 'hex'))) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			}
		}

		const parsed = workflowPayloadSchema.safeParse(
			parsePayload(raw, request.headers),
		);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid webinar workflow payload',
			};
		}
		await logEventFromContext(
			ctx,
			'zohomeeting.webhook.webinars.event',
			{},
			'completed',
		);
		return { success: true, data: parsed.data };
	},
};
