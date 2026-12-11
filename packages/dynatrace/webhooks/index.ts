import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { DynatraceContext } from '..';

// The documented problem notification template populates these Dynatrace placeholders.
const notification = z.looseObject({
	PID: z.string().min(1),
	ProblemID: z.string().min(1),
	State: z.string().min(1),
	ProblemTitle: z.string().optional(),
	ProblemDetailsJSON: z.looseObject({}).nullish(),
	ImpactedEntities: z.array(z.looseObject({})).nullish(),
});

function readBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function digest(input: string) {
	return createHash('sha256').update(input).digest();
}

const changed: CorsairWebhook<
	DynatraceContext,
	unknown,
	z.output<typeof notification>
> = {
	match: ({ body }) => notification.safeParse(readBody(body)).success,
	handler: async (ctx, request) => {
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
				error: 'Invalid Dynatrace webhook token',
			};
		}
		const parsed = notification.safeParse(readBody(request.payload));
		return parsed.success
			? { success: true, data: parsed.data }
			: {
					success: false,
					statusCode: 400,
					error: 'Invalid Dynatrace problem notification',
				};
	},
};

export const dynatraceWebhooks = { problems: { changed } } as const;

export const dynatraceWebhookSchemas = {
	'problems.changed': {
		description: 'Dynatrace problem opened, resolved, or updated.',
		payload: notification,
		response: notification,
	},
};

export function matchDynatraceWebhook(request: RawWebhookRequest) {
	return Boolean(
		getHeader(request.headers, 'Authorization')?.startsWith('Bearer ') &&
			changed.match(request),
	);
}
