import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { FormcraftsContext } from './index';

const identifier = z.string().regex(/^[a-zA-Z0-9_-]{1,100}$/);
const event = z.object({
	response_id: identifier,
	form_id: identifier,
	workspace_id: identifier,
	test: z.boolean(),
});

function headerValue(headers: RawWebhookRequest['headers'], name: string) {
	const matches = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	return typeof value === 'string' ? value : undefined;
}
const signatureHeader = 'x-formcrafts-signature';
export function matchWebhook(request: RawWebhookRequest) {
	return (
		Boolean(headerValue(request.headers, signatureHeader)) &&
		event.safeParse(request.body).success
	);
}

function verify(request: WebhookRequest, secret: string) {
	const signature = headerValue(request.headers, signatureHeader);
	const raw = request.rawBody;
	if (!signature || !raw || !secret.trim()) return false;
	const expected =
		'sha256=' + createHmac('sha256', secret).update(raw).digest('base64');
	const supplied = Buffer.from(signature);
	return (
		supplied.length === expected.length &&
		timingSafeEqual(supplied, Buffer.from(expected))
	);
}

// The request payload is untrusted. Only the validated event has a known shape.
const responseReceived: CorsairWebhook<
	FormcraftsContext,
	unknown,
	z.output<typeof event>
> = {
	match: (request) => event.safeParse(request.body).success,
	handler: async (ctx, request) => {
		const denied = {
			success: false,
			statusCode: 401,
			error: 'Invalid Formcrafts delivery',
		};
		if (!request.query?.tenantId || request.query.tenantId !== ctx.tenantId)
			return denied;
		let body = request.payload;
		if (request.hubVerified !== true) {
			if (!ctx.key || !verify(request, ctx.key) || !request.rawBody)
				return denied;
			// Only project fields from the bytes authenticated above.
			try {
				body = JSON.parse(request.rawBody);
			} catch {
				return denied;
			}
		}
		const parsed = event.safeParse(body);
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Formcrafts event',
			};
		return { success: true, data: parsed.data };
	},
};
export const webhooks = { events: { responseReceived } };
export const webhookSchemas = {
	'events.responseReceived': {
		payload: event,
		description:
			'Receive response, form and workspace IDs and the test flag for standard JSON response webhooks.',
	},
};
