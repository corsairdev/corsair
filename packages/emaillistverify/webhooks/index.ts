import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { EmailListVerifyContext } from '../index';

const delivery = z
	.object({
		id: z.uuid(),
		type: z.enum([
			'scheduled_verification.completed',
			'scheduled_verification.skipped',
			'scheduled_verification.failed',
			'scheduled_verification.test',
		]),
		createdAt: z.iso.datetime({ offset: true }),
		schedule: z.object({ id: z.int().positive() }),
		run: z
			.object({ id: z.int().positive(), listId: z.int().positive().nullish() })
			.nullable(),
	})
	.refine(
		(v) => (v.type === 'scheduled_verification.test') === (v.run === null),
	);
type Event = z.infer<typeof delivery>;
// Adapters may supply raw text or unvalidated JSON. Check the shape before dispatch.
function parse(input: unknown) {
	try {
		const body = typeof input === 'string' ? JSON.parse(input) : input;
		return delivery.safeParse(body).data;
	} catch {
		return undefined;
	}
}
export function matches({ body, headers }: RawWebhookRequest) {
	return (
		Object.keys(headers).some(
			(name) => name.toLowerCase() === 'elv-signature',
		) && !!parse(body)
	);
}

// https://api.emaillistverify.com/api-doc-json
function verify(request: WebhookRequest, secret: string) {
	const headers = Object.entries(request.headers).filter(
		([name]) => name.toLowerCase() === 'elv-signature',
	);
	const value = headers[0]?.[1];
	if (
		headers.length !== 1 ||
		typeof value !== 'string' ||
		!request.rawBody ||
		!secret.trim()
	)
		return false;
	const parts = /^t=(\d{10}),v1=([a-fA-F0-9]{64})$/.exec(value);
	if (!parts?.[1] || !parts[2]) return false;
	const timestamp = parts[1];
	if (Math.abs(Date.now() / 1000 - Number(timestamp)) >= 300) return false;
	const expected = createHmac('sha256', secret)
		.update(timestamp + '.' + request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(parts[2], 'hex'));
}

function event(
	type: Event['type'],
): CorsairWebhook<EmailListVerifyContext, unknown, Event> {
	return {
		match: ({ body }) => parse(body)?.type === type,
		handler: async (ctx, request) => {
			const denied = {
				success: false,
				statusCode: 401,
				error: 'Webhook authentication failed',
			};
			let id: string | null | undefined;
			let secret: string | null | undefined;
			try {
				id = await ctx.keys?.get_webhook_id();
				if (!id) return denied;
				if (request.hubVerified !== true)
					secret = await ctx.keys?.get_webhook_secret();
			} catch (error) {
				if (
					error instanceof Error &&
					/^No DEK found for (account|integration)/i.test(error.message)
				)
					return denied;
				return {
					success: false,
					statusCode: 503,
					error: 'Webhook credentials unavailable',
				};
			}
			if (request.hubVerified !== true && (!secret || !verify(request, secret)))
				return denied;
			const data = parse(request.rawBody ?? request.payload);
			if (
				!data ||
				data.type !== type ||
				JSON.stringify(data) !== JSON.stringify(parse(request.payload))
			)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook event',
				};
			if (String(data.schedule.id) !== id) return denied;
			return { success: true, data };
		},
	};
}
export const webhooks = {
	schedules: {
		completed: event('scheduled_verification.completed'),
		skipped: event('scheduled_verification.skipped'),
		failed: event('scheduled_verification.failed'),
		test: event('scheduled_verification.test'),
	},
};
export const webhookSchemas = {
	'schedules.completed': {
		payload: delivery,
		description: 'Receive scheduled_verification.completed notifications.',
	},
	'schedules.skipped': {
		payload: delivery,
		description: 'Receive scheduled_verification.skipped notifications.',
	},
	'schedules.failed': {
		payload: delivery,
		description: 'Receive scheduled_verification.failed notifications.',
	},
	'schedules.test': {
		payload: delivery,
		description: 'Receive scheduled_verification.test notifications.',
	},
};
