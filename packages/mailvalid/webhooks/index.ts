import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { MailValidContext } from '../index';

const count = z.int().nonnegative().nullish();
const summary = z.object({
	job_id: z.uuid(),
	total_emails: count,
	processed_emails: count,
	valid_count: count,
	invalid_count: count,
	credits_used: count,
});
function notification<const S extends 'completed' | 'failed' | 'cancelled'>(
	status: S,
) {
	return z.object({
		event: z.literal(`job.${status}` as const),
		timestamp: z.iso.datetime({ offset: true }),
		data: summary.extend({ status: z.literal(status) }),
	});
}
const completed = notification('completed');
const failed = notification('failed');
const cancelled = notification('cancelled');
const event = z.discriminatedUnion('event', [completed, failed, cancelled]);
type Event = z.infer<typeof event>;
const paths = {
	'job.completed': 'jobs.completed',
	'job.failed': 'jobs.failed',
	'job.cancelled': 'jobs.cancelled',
} as const;

// Adapters may supply raw text or unvalidated JSON. Only the event schema can establish its shape.
function parse(body: unknown) {
	try {
		return event.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}

type Headers = RawWebhookRequest['headers'];
function signature(headers: Headers) {
	const fields = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'x-mailvalid-signature',
	);
	const value = fields.length === 1 ? fields[0]?.[1] : undefined;
	return typeof value === 'string' && /^[0-9a-f]{64}$/i.test(value)
		? value
		: undefined;
}
function verify(headers: Headers, body: string | undefined, secret: string) {
	const supplied = signature(headers);
	if (!secret.trim() || !supplied || !body) return false;
	const expected = createHmac('sha256', secret).update(body).digest();
	return timingSafeEqual(expected, Buffer.from(supplied, 'hex'));
}

export const webhookContract: PluginWebhookContract = {
	verify: ({ headers, rawBody }, secret) =>
		verify(headers, rawBody, secret) && Boolean(parse(rawBody)),
	eventName: ({ rawBody }) => {
		const payload = parse(rawBody);
		return payload ? paths[payload.event] : null;
	},
};
export function matches({ headers, body }: RawWebhookRequest) {
	return Boolean(signature(headers) && parse(body));
}
// The adapter supplies an unvalidated payload. Each event parser checks its own shape.
function receive(
	type: Event['event'],
): CorsairWebhook<MailValidContext, unknown, Event> {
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
					error: 'Invalid MailValid signature',
				};
			// Authenticate and parse the same bytes. Never follow provider-supplied result URLs.
			const data = parse(request.rawBody ?? request.payload);
			if (data?.event !== type)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid MailValid event',
				};
			return { success: true, statusCode: 200, data };
		},
	};
}
export const webhooks = {
	jobs: {
		completed: receive('job.completed'),
		failed: receive('job.failed'),
		cancelled: receive('job.cancelled'),
	},
};
export const webhookSchemas = {
	'jobs.completed': {
		payload: completed,
		description: 'A bulk verification job completed.',
	},
	'jobs.failed': {
		payload: failed,
		description: 'A bulk verification job failed.',
	},
	'jobs.cancelled': {
		payload: cancelled,
		description: 'A bulk verification job was cancelled.',
	},
};
