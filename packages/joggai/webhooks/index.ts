import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { JoggAIContext } from '../index';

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
	event_id: id,
	event: z.literal('generated_avatar_video_success'),
	data: z.object({ video_id: id, status: z.literal('completed') }),
});
const failed = z.object({
	event_id: id,
	event: z.literal('generated_avatar_video_failed'),
	data: z.object({ video_id: id, status: z.literal('failed') }),
});
const event = z.discriminatedUnion('event', [completed, failed]);
type Event = z.infer<typeof event>;

// Adapters may supply raw text or unvalidated JSON. Only the event schema can establish its shape.
function parse(body: unknown) {
	try {
		return event.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}

// https://docs.jogg.ai/api-reference/v2/API%20Documentation/WebhookIntegration
function verify(headers: Headers, raw: string | undefined, secret: string) {
	const signature = header(headers, 'x-webhook-signature');
	if (!secret.trim() || !raw || !/^[a-f0-9]{64}$/.test(signature)) return false;
	const expected = createHmac('sha256', secret).update(raw).digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}
export const webhookContract: PluginWebhookContract = {
	verify: ({ headers, rawBody }, secret) => verify(headers, rawBody, secret),
	eventName: ({ rawBody }) =>
		parse(rawBody)?.event === 'generated_avatar_video_success'
			? 'video.completed'
			: parse(rawBody)?.event === 'generated_avatar_video_failed'
				? 'video.failed'
				: null,
};
export function matches({ headers, body }: RawWebhookRequest) {
	return Boolean(header(headers, 'x-webhook-signature') && parse(body));
}
// The adapter supplies an unvalidated payload. Each event parser checks its own shape.
function receive(
	type: Event['event'],
): CorsairWebhook<JoggAIContext, unknown, Event> {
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
					error: 'Invalid JoggAI signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (data?.event !== type)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid JoggAI event',
				};
			return { success: true, statusCode: 200, data };
		},
	};
}

export const webhooks = {
	video: {
		completed: receive('generated_avatar_video_success'),
		failed: receive('generated_avatar_video_failed'),
	},
};
export const webhookSchemas = {
	'video.completed': {
		payload: completed,
		description: 'A video finished rendering.',
	},
	'video.failed': { payload: failed, description: 'A video failed to render.' },
};
