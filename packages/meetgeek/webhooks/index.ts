import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { MeetgeekContext } from '../index';

const routing = z.string().regex(/^[a-z0-9][a-z0-9_-]{0,127}$/i);
const config = z.object({ secret: z.string().min(1), routingId: routing });
const successMessage = 'File analyzed successfully';
const failureMessage = 'File analyzed failed';

export function matchMeetgeekTenant(request: Pick<RawWebhookRequest, 'query'>) {
	const result = routing.safeParse(request.query?.routing_id);
	return result.success
		? { linkType: 'webhook_routing_id', externalId: result.data }
		: null;
}

export function matchesMeetgeek(request: RawWebhookRequest) {
	const payload = readBodyRecord(request);
	return (
		(payload?.message === successMessage ||
			payload?.message === failureMessage) &&
		Boolean(matchMeetgeekTenant(request))
	);
}

function event<T extends z.ZodType>(message: string, schema: T) {
	const handler: CorsairWebhook<MeetgeekContext, unknown, z.output<T>> = {
		match: (request) => readBodyRecord(request)?.message === message,
		handler: async (ctx, request) => {
			if (!request.hubVerified) {
				const settings = config.safeParse(JSON.parse(ctx.key || '{}'));
				const route = matchMeetgeekTenant(request);
				const raw = request.rawBody;
				const signature = Object.entries(request.headers).find(
					([name]) => name.toLowerCase() === 'x-mg-signature',
				)?.[1];
				if (
					!settings.success ||
					route?.externalId !== settings.data.routingId ||
					raw === undefined ||
					typeof signature !== 'string' ||
					!/^[0-9a-f]{64}$/.test(signature)
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid MeetGeek webhook signature or routing ID.',
					};
				const expected = createHmac('sha256', settings.data.secret)
					.update(raw)
					.digest();
				if (!timingSafeEqual(expected, Buffer.from(signature, 'hex')))
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid MeetGeek webhook signature.',
					};
			}
			const result = schema.safeParse(request.payload);
			if (!result.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid MeetGeek webhook payload.',
				};
			return { success: true, data: result.data };
		},
	};
	return { handler, schema };
}

const succeeded = event(
	successMessage,
	z.object({ message: z.literal(successMessage), meeting_id: z.uuid() }),
);
const failed = event(
	failureMessage,
	z.object({ message: z.literal(failureMessage) }),
);

export const webhooks = {
	analysis: { succeeded: succeeded.handler, failed: failed.handler },
};
export const webhookSchemas = {
	'analysis.succeeded': { response: succeeded.schema },
	'analysis.failed': { response: failed.schema },
};
