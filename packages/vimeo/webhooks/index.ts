import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { VimeoContext } from '../index';

// Vimeo API v3.4.9 app webhook types.
export const vimeoEvents = {
	automaticThumbnailAvailable: 'automatic-thumbnail-available',
	contentScanCompleted: 'content-scan-completed',
	liveEventArchiveAvailable: 'live-event-archive-available',
	liveEventClipCreated: 'live-event-clip-created',
	liveEventDeleted: 'live-event-deleted',
	liveEventEnded: 'live-event-ended',
	liveEventStarted: 'live-event-started',
	liveEventUpdated: 'live-event-updated',
	registrationCreated: 'registration-created',
	registrationDeleted: 'registration-deleted',
	registrationUpdated: 'registration-updated',
	transcriptStatusComplete: 'transcript-status-complete',
	transcriptStatusUpdated: 'transcript-status-updated',
	videoCreated: 'video-created',
	videoDeleted: 'video-deleted',
	videoTranscodeComplete: 'video-transcode-complete',
	videoTranscodeFullyPlayable: 'video-transcode-fully-playable',
	videoTranscodePlayable: 'video-transcode-playable',
	videoUpdated: 'video-updated',
	videoUploadFailed: 'video-upload-failed',
} as const;

const eventType = z.enum(vimeoEvents);
const payload = z.looseObject({
	webhook_type: eventType,
	timestamp: z.number().int(),
	data: z.looseObject({
		clip_uri: z.string().nullish(),
		video_uri: z.string().nullish(),
		version_uri: z.string().nullish(),
		live_event_uri: z.string().nullish(),
		resource_uri: z.string().nullish(),
		registrant_uuid: z.string().nullish(),
		sequence_number: z.number().int().nullish(),
	}),
});
type Payload = z.infer<typeof payload>;
type Event = keyof typeof vimeoEvents;
type Handler = CorsairWebhook<VimeoContext, unknown, Payload>;

function readBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function signatureHeader(
	headers: RawWebhookRequest['headers'],
): string | undefined {
	const entries = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'x-webhook-signature',
	);
	return entries.length === 1 && typeof entries[0]?.[1] === 'string'
		? entries[0][1]
		: undefined;
}

export function verifyVimeoWebhook(
	secret: string,
	request: WebhookRequest,
): boolean {
	const signature = signatureHeader(request.headers);
	if (
		!secret ||
		request.rawBody === undefined ||
		!signature ||
		!/^[a-f0-9]{64}$/i.test(signature)
	)
		return false;
	const digest = createHmac('sha256', secret).update(request.rawBody).digest();
	return timingSafeEqual(digest, Buffer.from(signature, 'hex'));
}

export function matchesVimeoWebhook(request: RawWebhookRequest): boolean {
	return (
		signatureHeader(request.headers) !== undefined &&
		payload.safeParse(readBody(request.body)).success
	);
}

function eventSchema(type: Payload['webhook_type']) {
	return z.lazy(() => payload.extend({ webhook_type: z.literal(type) }));
}

function handlerFor(type: Payload['webhook_type']): Handler {
	const schema = eventSchema(type);
	return {
		match: ({ body }) => schema.safeParse(readBody(body)).success,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyVimeoWebhook(ctx.key, request)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Vimeo webhook signature',
				};
			}
			const parsed = schema.safeParse(
				readBody(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Vimeo webhook payload',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}

export const vimeoWebhooks = {
	events: Object.fromEntries(
		Object.entries(vimeoEvents).map(([name, type]) => [name, handlerFor(type)]),
	) as Record<Event, Handler>,
};

export const vimeoWebhookSchemas = Object.fromEntries(
	Object.entries(vimeoEvents).map(([name, type]) => [
		`events.${name}`,
		eventSchema(type),
	]),
);
