import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { TemplateFoxContext } from './index';

const event = z.discriminatedUnion('event', [
	z.object({
		event: z.literal('pdf.completed'),
		job_id: z.uuid(),
		status: z.literal('completed'),
	}),
	z.object({
		event: z.literal('pdf.failed'),
		job_id: z.uuid(),
		status: z.literal('failed'),
	}),
]);

function headerValue(headers: RawWebhookRequest['headers'], name: string) {
	const matches = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	return typeof value === 'string' ? value : undefined;
}
const signatureHeader = 'x-templatefox-signature';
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
	const timestamp = headerValue(request.headers, 'x-templatefox-timestamp');
	if (
		secret.length < 16 ||
		secret.length > 256 ||
		!timestamp ||
		!/^\d{10}$/.test(timestamp) ||
		Math.abs(Date.now() / 1000 - Number(timestamp)) > 300
	)
		return false;
	const expected =
		'sha256=' +
		createHmac('sha256', secret)
			.update(timestamp + '.' + raw)
			.digest('hex');
	const supplied = Buffer.from(signature);
	return (
		supplied.length === expected.length &&
		timingSafeEqual(supplied, Buffer.from(expected))
	);
}

// The request payload is untrusted. Only the validated event has a known shape.
const jobResolved: CorsairWebhook<
	TemplateFoxContext,
	unknown,
	z.output<typeof event>
> = {
	match: (request) => event.safeParse(request.body).success,
	handler: async (ctx, request) => {
		const denied = {
			success: false,
			statusCode: 401,
			error: 'Invalid TemplateFox delivery',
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
				error: 'Invalid TemplateFox event',
			};
		return { success: true, data: parsed.data };
	},
};
export const webhooks = { events: { jobResolved } };
export const webhookSchemas = {
	'events.jobResolved': {
		payload: event,
		description:
			'Receive the job ID, event and status for pdf.completed or pdf.failed.',
	},
};
