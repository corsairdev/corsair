import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { SynthesiaContext } from '../index';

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
	type: z.literal('video.completed'),
	data: z.object({ id, status: z.literal('complete') }),
});
const failed = z.object({
	type: z.literal('video.failed'),
	data: z.object({ id, status: z.literal('error') }),
});
const event = z.discriminatedUnion('type', [completed, failed]);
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

// https://developers.synthesia.io/docs/verifying-synthesia-signatures
function verify(headers: Headers, raw: string | undefined, secret: string) {
	const stamp = header(headers, 'synthesia-timestamp');
	const signature = header(headers, 'synthesia-signature');
	if (
		!secret.trim() ||
		!raw ||
		!/^\d{10}(?:\d{3})?$/.test(stamp) ||
		!/^[a-f0-9]{64}$/.test(signature)
	)
		return false;
	const time = Number(stamp) * (stamp.length === 10 ? 1000 : 1);
	if (Math.abs(Date.now() - time) > 600000) return false;
	const expected = createHmac('sha256', secret)
		.update(stamp + '.')
		.update(raw)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}
export const webhookContract: PluginWebhookContract = {
	verify: ({ headers, rawBody }, secret) => verify(headers, rawBody, secret),
	eventName: ({ rawBody }) => parse(rawBody)?.type ?? null,
};
export function matches({ headers, body }: RawWebhookRequest) {
	return Boolean(header(headers, 'synthesia-signature') && parse(body));
}
function receive(
	type: Event['type'],
): CorsairWebhook<SynthesiaContext, unknown, Event> {
	return {
		match: ({ body }) => parse(body)?.type === type,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verify(request.headers, request.rawBody, ctx.key ?? '')
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Synthesia signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (data?.type !== type)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Synthesia event',
				};
			return { success: true, statusCode: 200, data };
		},
	};
}
export const webhooks = {
	video: {
		completed: receive('video.completed'),
		failed: receive('video.failed'),
	},
};
export const webhookSchemas = {
	'video.completed': {
		payload: completed,
		description: 'A video finished rendering.',
	},
	'video.failed': { payload: failed, description: 'A video failed to render.' },
};
