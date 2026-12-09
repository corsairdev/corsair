import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { CrowdinContext } from '..';

const event = z.looseObject({
	event: z.string().regex(/^[a-zA-Z]+\.[a-zA-Z0-9_.-]+$/),
});
const schema = z.union([
	event,
	z.looseObject({ events: z.array(event).min(1) }),
]);

function parse(body: unknown) {
	try {
		return schema.safeParse(typeof body === 'string' ? JSON.parse(body) : body);
	} catch {
		return schema.safeParse(undefined);
	}
}

function digest(value: string) {
	return createHash('sha256').update(value).digest();
}

export function matchCrowdinWebhook(request: RawWebhookRequest) {
	return Boolean(
		getHeader(request.headers, 'Authorization')?.startsWith('Bearer ') &&
			parse(request.body).success,
	);
}

const received: CorsairWebhook<
	CrowdinContext,
	unknown,
	z.output<typeof schema>
> = {
	match: ({ body }) => parse(body).success,
	handler: async (ctx, request) => {
		// The provider sends the header configured in the webhook. Use the Authorization bearer form.
		const authorization = getHeader(request.headers, 'Authorization');
		if (
			!request.hubVerified &&
			(!authorization ||
				!ctx.key ||
				!timingSafeEqual(digest(authorization), digest(`Bearer ${ctx.key}`)))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Crowdin webhook authorization',
			};
		}
		const parsed = parse(request.payload);
		return parsed.success
			? { success: true, data: parsed.data }
			: {
					success: false,
					statusCode: 400,
					error: 'Invalid Crowdin webhook payload',
				};
	},
};

export const crowdinWebhooks = { events: { received } } as const;
export const crowdinWebhookSchemas = {
	'events.received': {
		payload: schema,
		response: schema,
		description: 'Crowdin JSON delivery of one event or a batch of events.',
	},
};
