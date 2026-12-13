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
// https://docs.speechmatics.com/api-ref/batch/create-a-new-job (notification_config)
const event = z.object({
	id: z.string().regex(/^[a-zA-Z0-9_-]{1,128}$/),
	status: z.enum(['done', 'rejected']),
});
type Event = z.infer<typeof event>;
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
		return data && empty(rawBody) ? 'jobs.' + data.status : null;
	},
};
export function matches({ headers, query, body }: RawWebhookRequest) {
	return Boolean(
		header(headers, 'x-speechmatics-token') &&
			empty(body) &&
			event.safeParse(query).success,
	);
}
function receive(
	status: Event['status'],
): CorsairWebhook<SpeechmaticsContext, unknown, Event> {
	return {
		match: ({ query, body }) =>
			empty(body) && event.safeParse(query).data?.status === status,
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
			const data = event.safeParse(request.query).data;
			if (!empty(request.rawBody ?? request.payload) || data?.status !== status)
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
	jobs: { done: receive('done'), rejected: receive('rejected') },
};
export const webhookSchemas = {
	'jobs.done': {
		payload: event.extend({ status: z.literal('done') }),
		description:
			'Batch job finished. ID and status come from the query. The POST body is empty.',
	},
	'jobs.rejected': {
		payload: event.extend({ status: z.literal('rejected') }),
		description:
			'Batch job rejected. ID and status come from the query. The POST body is empty.',
	},
};
