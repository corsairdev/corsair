import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { sanitizeAdobeResult } from '../endpoints/operations';
import type { AdobePdfServicesContext } from '../index';

function secretHeader(headers: RawWebhookRequest['headers']) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === 'x-adobe-webhook-secret',
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

function event<const Status extends 'done' | 'failed'>(status: Status) {
	const payload = z.object({
		jobID: z.string().min(1),
		statusResponse: z.looseObject({ status: z.literal(status) }),
	});
	const webhook: CorsairWebhook<
		AdobePdfServicesContext,
		unknown,
		z.output<typeof payload>
	> = {
		match: (request) => payload.safeParse(request.body).success,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true) {
				const provided = secretHeader(request.headers);
				const hash = (secret: string) =>
					createHash('sha256').update(secret).digest();
				if (
					!provided ||
					!ctx.key ||
					!timingSafeEqual(hash(provided), hash(ctx.key))
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Adobe callback secret',
					};
				}
			}
			const parsed = payload.safeParse(sanitizeAdobeResult(request.payload));
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Adobe job notification',
				};
			return {
				success: true,
				data: parsed.data,
				returnToSender: { ack: 'done' },
			};
		},
	};
	return { webhook, payload };
}
const done = event('done');
const failed = event('failed');

export const adobepdfservicesWebhooks = {
	events: { jobDone: done.webhook, jobFailed: failed.webhook },
};
export const adobepdfservicesWebhookSchemas = {
	'events.jobDone': {
		payload: done.payload,
		description: 'A PDF job completed.',
	},
	'events.jobFailed': {
		payload: failed.payload,
		description: 'A PDF job failed.',
	},
};

export function matchesAdobeWebhook(request: RawWebhookRequest) {
	return Boolean(
		secretHeader(request.headers) &&
			(done.payload.safeParse(request.body).success ||
				failed.payload.safeParse(request.body).success),
	);
}
