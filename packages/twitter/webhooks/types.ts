import { createHmac, timingSafeEqual } from 'node:crypto';
import type { RawWebhookRequest, WebhookRequest } from 'corsair/core';
import { z } from 'zod';

// ── Event Schemas ─────────────────────────────────────────────────────────────

const TwitterV1UserSchema = z.object({
	id_str: z.string(),
	name: z.string(),
	screen_name: z.string(),
	profile_image_url_https: z.string().optional(),
	verified: z.boolean().optional(),
	followers_count: z.number().optional(),
	friends_count: z.number().optional(),
});

const TwitterV1TweetSchema = z.object({
	id_str: z.string(),
	text: z.string(),
	created_at: z.string().optional(),
	user: TwitterV1UserSchema.optional(),
	in_reply_to_status_id_str: z.string().nullable().optional(),
	in_reply_to_user_id_str: z.string().nullable().optional(),
	in_reply_to_screen_name: z.string().nullable().optional(),
	quoted_status_id_str: z.string().nullable().optional(),
	is_quote_status: z.boolean().optional(),
	retweet_count: z.number().optional(),
	favorite_count: z.number().optional(),
	lang: z.string().optional(),
});

export const TweetCreateEventSchema = z.object({
	for_user_id: z.string(),
	tweet_create_events: z.array(TwitterV1TweetSchema),
});

// ── Event Types ───────────────────────────────────────────────────────────────

export type TweetCreateEvent = z.infer<typeof TweetCreateEventSchema>;

export type TwitterWebhookEvent = TweetCreateEvent;

// ── Webhook Outputs Map ───────────────────────────────────────────────────────

export type TwitterWebhookOutputs = {
	tweetCreate: TweetCreateEvent;
};

// ── Matcher Helpers ───────────────────────────────────────────────────────────

// body is untyped at the call site because it can be a raw string (pre-middleware)
// or an already-parsed object, depending on the framework execution path
function parseBody(body: unknown): Record<string, unknown> {
	if (typeof body === 'string') {
		try {
			// body arrives as raw string when not pre-parsed by middleware
			return JSON.parse(body) as Record<string, unknown>;
		} catch {
			return {};
		}
	}
	if (body && typeof body === 'object') {
		// body is already parsed by upstream middleware
		return body as Record<string, unknown>;
	}
	return {};
}

export function createTwitterMatch(
	eventKey: string,
): (request: RawWebhookRequest) => boolean {
	return (request: RawWebhookRequest) => {
		const parsed = parseBody(request.body);
		return eventKey in parsed;
	};
}

// WebhookRequest is generic; payload type is unknown here because signature
// verification must happen before the payload can be safely typed
export function verifyTwitterWebhookSignature(
	request: WebhookRequest<unknown>,
	secret: string,
): { valid: boolean; error?: string } {
	const rawHeader = request.headers['x-twitter-webhooks-signature'];
	const signature = Array.isArray(rawHeader) ? rawHeader[0] : rawHeader;

	if (!signature) {
		return {
			valid: false,
			error: 'Missing x-twitter-webhooks-signature header',
		};
	}
	// If no secret is configured, treat as invalid
	if (!secret) {
		return { valid: false, error: 'Missing webhook secret' };
	}

	const rawBody = request.rawBody;
	if (!rawBody) {
		return {
			valid: false,
			error: 'Missing raw body for signature verification',
		};
	}

	if (!signature.startsWith('sha256=')) {
		return { valid: false, error: 'Invalid webhook signature' };
	}

	const expected = `sha256=${createHmac('sha256', secret).update(rawBody, 'utf8').digest('base64')}`;
	const providedBuf = Buffer.from(signature, 'utf8');
	const expectedBuf = Buffer.from(expected, 'utf8');

	if (
		providedBuf.length !== expectedBuf.length ||
		!timingSafeEqual(providedBuf, expectedBuf)
	) {
		return { valid: false, error: 'Invalid webhook signature' };
	}

	return { valid: true };
}
