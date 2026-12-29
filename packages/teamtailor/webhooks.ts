import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { TeamtailorContext } from './index';

const resourceId = z.string().regex(/^[0-9]{1,30}$/);
const event = z.object({
	payload: z.union([
		z.object({
			event_name: z.enum([
				'candidate.create',
				'candidate.update',
				'candidate.destroy',
				'job.create',
				'job.update',
				'job.destroy',
				'job_application.create',
				'job_application.update',
				'job_application.destroy',
			]),
			data: z.object({ id: resourceId }),
		}),
		z.object({
			event_name: z.literal('audit_event.create'),
			id: z.number().int().positive(),
		}),
	]),
});

function headerValue(headers: RawWebhookRequest['headers'], name: string) {
	const matches = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	return typeof value === 'string' ? value : undefined;
}
const signatureHeader = 'tt-signature';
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
	if (signature.length > 128) return false;
	const decoded = Buffer.from(signature, 'base64');
	if (decoded.toString('base64') !== signature) return false;
	const timestamp = /^t=(\d{10}),v2=[a-f0-9]{64}$/.exec(
		decoded.toString('utf8'),
	)?.[1];
	if (!timestamp || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300)
		return false;
	const digest = createHmac('sha256', secret)
		.update(timestamp + '.' + raw)
		.digest('hex');
	const expected = Buffer.from('t=' + timestamp + ',v2=' + digest).toString(
		'base64',
	);
	const supplied = Buffer.from(signature);
	return (
		supplied.length === expected.length &&
		timingSafeEqual(supplied, Buffer.from(expected))
	);
}

// The request payload is untrusted. Only the validated event has a known shape.
const companyEvent: CorsairWebhook<
	TeamtailorContext,
	unknown,
	z.output<typeof event>
> = {
	match: (request) => event.safeParse(request.body).success,
	handler: async (ctx, request) => {
		const denied = {
			success: false,
			statusCode: 401,
			error: 'Invalid Teamtailor delivery',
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
				error: 'Invalid Teamtailor event',
			};
		return { success: true, data: parsed.data };
	},
};
export const webhooks = { events: { companyEvent } };
export const webhookSchemas = {
	'events.companyEvent': {
		payload: event,
		description:
			'Receive company webhook event names and IDs for candidate, job and job_application create, update and destroy, plus audit_event.create.',
	},
};
