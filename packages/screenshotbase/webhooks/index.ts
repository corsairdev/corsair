import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { ScreenshotbaseContext } from '../index';

type Headers = RawWebhookRequest['headers'];
function header(headers: Headers, name: string) {
	const fields = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = fields.length === 1 ? fields[0]?.[1] : undefined;
	return typeof value === 'string' && value.length <= 1024 ? value : '';
}
const id = z.string().regex(/^[A-Za-z0-9_-]{1,128}$/);
const completed = z.object({
	id,
	event: z.literal('screenshot.completed'),
	data: z.object({
		job_id: id,
		status: z.literal('completed'),
		sandbox: z.boolean().optional(),
	}),
});
const failed = z.object({
	id,
	event: z.literal('screenshot.failed'),
	data: z.object({
		job_id: id,
		status: z.literal('failed'),
		sandbox: z.boolean().optional(),
	}),
});
const event = z.discriminatedUnion('event', [completed, failed]);
type Event = z.infer<typeof event>;

// Adapters may supply raw text or unvalidated JSON. Check the shape before dispatch.
function parse(body: unknown) {
	try {
		return event.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}

// https://screenshotbase.com/docs/async/#webhooks
function verify(headers: Headers, raw: string | undefined, secret: string) {
	const stamp = header(headers, 'x-screenshotbase-timestamp');
	if (
		!secret.trim() ||
		!raw ||
		!/^\d{10}$/.test(stamp) ||
		Math.abs(Math.floor(Date.now() / 1000) - Number(stamp)) > 300
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(stamp + '.' + raw)
		.digest();
	return header(headers, 'x-screenshotbase-signature')
		.split(',')
		.some((part) => {
			const signature = part.trim();
			return (
				/^v1=[a-f0-9]{64}$/.test(signature) &&
				timingSafeEqual(expected, Buffer.from(signature.slice(3), 'hex'))
			);
		});
}
export const webhookContract: PluginWebhookContract = {
	verify: ({ headers, rawBody }, secret) => verify(headers, rawBody, secret),
	eventName: ({ rawBody }) =>
		parse(rawBody)?.event === 'screenshot.completed'
			? 'screenshot.completed'
			: parse(rawBody)?.event === 'screenshot.failed'
				? 'screenshot.failed'
				: null,
};
export function matches({ headers, body }: RawWebhookRequest) {
	return Boolean(header(headers, 'x-screenshotbase-signature') && parse(body));
}
// Only the parsed event has a known type. The webhook adapter supplies unvalidated input.
function receive(
	type: Event['event'],
): CorsairWebhook<ScreenshotbaseContext, unknown, Event> {
	return {
		match: ({ body }) => parse(body)?.event === type,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verify(request.headers, request.rawBody, ctx.key ?? '')
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Screenshotbase signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (data?.event !== type)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Screenshotbase event',
				};
			return { success: true, statusCode: 200, data };
		},
	};
}

export const webhooks = {
	screenshot: {
		completed: receive('screenshot.completed'),
		failed: receive('screenshot.failed'),
	},
};
export const webhookSchemas = {
	'screenshot.completed': {
		payload: completed,
		description: 'A screenshot finished rendering.',
	},
	'screenshot.failed': {
		payload: failed,
		description: 'A screenshot failed to render.',
	},
};
