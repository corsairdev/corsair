import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { StraleContext } from '../index';

const payload = z.object({
	event: z.enum(['job.completed', 'job.failed']),
	transaction_id: z.string().min(1),
	status: z.string().min(1),
	capability_slug: z.string().min(1),
	completed_at: z.string().nullable(),
	poll_url: z.string().optional(),
});
type Job = z.infer<typeof payload>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

function authentic(
	request: { rawBody?: string; headers: RawWebhookRequest['headers'] },
	secret: string,
) {
	const signature = header(request.headers, 'strale-signature');
	const match = signature?.match(/^t=(\d+),\s*v1=([a-f\d]{64})$/i);
	if (!match?.[1] || !match[2] || !secret || !request.rawBody) return false;
	if (Math.abs(Date.now() / 1000 - Number(match[1])) > 300) return false;
	// Signature wire format matches Strale apps/api/src/lib/jobs/callbacks.ts.
	const expected = createHmac('sha256', secret)
		.update(`${match[1]}.${request.rawBody}`)
		.digest();
	return timingSafeEqual(expected, Buffer.from(match[2], 'hex'));
}

export function straleWebhookMatcher(request: RawWebhookRequest) {
	return payload.safeParse(request.body).success;
}

function handler(
	event: Job['event'],
): CorsairWebhook<StraleContext, Job, Omit<Job, 'poll_url'>> {
	return {
		match: ({ body }) => payload.safeParse(body).data?.event === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !authentic(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Strale callback signature.',
				};
			}
			const parsed = payload.safeParse(request.payload);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Strale callback payload.',
				};
			const { poll_url: _url, ...data } = parsed.data;
			for (const field of Object.keys(request.payload) as Array<keyof Job>) {
				if (!Object.hasOwn(data, field)) delete request.payload[field];
			}
			Object.assign(request.payload, data);
			return { success: true, data };
		},
	};
}
export const straleWebhooks = {
	jobs: { completed: handler('job.completed'), failed: handler('job.failed') },
};
const response = payload.omit({ poll_url: true });
export const straleWebhookSchemas = {
	'jobs.completed': {
		description: 'A Strale job finished successfully.',
		payload,
		response,
	},
	'jobs.failed': {
		description: 'A Strale job finished with an error.',
		payload,
		response,
	},
};
