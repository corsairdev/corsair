import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { SpeechmaticsContext } from '../index';

type Headers = RawWebhookRequest['headers'];
function header(headers: Headers, name: string) {
	const fields = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = fields.length === 1 ? fields[0]?.[1] : undefined;
	return typeof value === 'string' && value.length <= 1024 ? value : '';
}
// https://beta-docs.speechmatics.com/speech-to-text/batch/notifications
const id = z.string().regex(/^[a-zA-Z0-9_-]{1,128}$/);
const done = z.object({ id, status: z.literal('success') });
const rejected = z.object({
	id,
	status: z.enum(['error', 'fetch_error', 'trim_error']),
});
const event = z.discriminatedUnion('status', [done, rejected]);
const payload = z.strictObject({});
function verify(headers: Headers, secret: string) {
	const token = header(headers, 'x-speechmatics-token');
	if (
		!/^[A-Za-z0-9_-]{1,1024}$/.test(secret) ||
		token.length !== secret.length ||
		!/^[A-Za-z0-9_-]+$/.test(token)
	)
		return false;
	return timingSafeEqual(Buffer.from(token), Buffer.from(secret));
}
// Adapters may supply raw text or unvalidated JSON. Check the shape before dispatch.
function empty(body: unknown) {
	return (
		body === '' ||
		(typeof body === 'object' &&
			body !== null &&
			!Array.isArray(body) &&
			Object.keys(body).length === 0)
	);
}
export const webhookContract: PluginWebhookContract = {
	verify: ({ headers }, secret) => verify(headers, secret),
	eventName: ({ query, rawBody }) => {
		const data = event.safeParse(query).data;
		if (!data || !empty(rawBody)) return null;
		return data.status === 'success' ? 'jobs.done' : 'jobs.rejected';
	},
};
export function matches({ headers, query, body }: RawWebhookRequest) {
	return Boolean(
		header(headers, 'x-speechmatics-token') &&
			empty(body) &&
			event.safeParse(query).success,
	);
}
function receive<T extends z.infer<typeof event>>(
	schema: z.ZodType<T>,
): CorsairWebhook<SpeechmaticsContext, unknown, T> {
	return {
		match: ({ query, body }) => empty(body) && schema.safeParse(query).success,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verify(request.headers, ctx.key ?? '')
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Speechmatics token',
				};
			const data = schema.safeParse(request.query).data;
			if (!empty(request.rawBody ?? request.payload) || !data)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Speechmatics notification',
				};
			return { success: true, statusCode: 200, data };
		},
	};
}
export const webhooks = {
	jobs: { done: receive(done), rejected: receive(rejected) },
};
export const webhookSchemas = {
	'jobs.done': {
		payload,
		response: done,
		description:
			'Successful batch notification (success). ID and status come from the query. The POST body is empty.',
	},
	'jobs.rejected': {
		payload,
		response: rejected,
		description:
			'Failed batch notification (error, fetch_error or trim_error). ID and status come from the query. The POST body is empty.',
	},
};
