import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord, readQueryParam } from 'corsair/core';
import { z } from 'zod';
import type { MicrosoftTodoContext } from '../index';

const resourcePattern =
	/^\/?(?:v1\.0\/)?(?:me|users\/[^/]+)\/todo\/lists\/[^/]+\/tasks(?:\/[^/]+)?$/i;

const notification = z
	.object({
		subscriptionId: z.string().min(1),
		subscriptionExpirationDateTime: z.string().nullish(),
		resource: z.string().regex(resourcePattern),
		changeType: z.enum(['created', 'updated', 'deleted']),
		clientState: z.string().max(128).optional(),
		resourceData: z
			.object({ id: z.string().nullish() })
			.passthrough()
			.nullish(),
	})
	.passthrough();

const delivery = z
	.object({ value: z.array(notification).min(1) })
	.passthrough();
const change = z.object({
	subscriptionId: z.string(),
	changeType: z.enum(['created', 'updated', 'deleted']),
	resourceId: z.string().optional(),
});
const changes = z.object({ changes: z.array(change) });
const challenge = z.object({ validationToken: z.string().min(1).max(4096) });
const challengeRequest = z
	.object({ validationToken: challenge.shape.validationToken.optional() })
	.passthrough();

function validationToken(request: RawWebhookRequest): string | undefined {
	if (readQueryParam(request, 'corsairPlugin') !== 'microsofttodo')
		return undefined;
	return readQueryParam(request, 'validationToken');
}

function eventMatches(request: RawWebhookRequest): boolean {
	const body = readBodyRecord(request);
	return (
		Array.isArray(body?.value) &&
		body.value.some((item: unknown) => {
			if (typeof item !== 'object' || item === null || !('resource' in item))
				return false;
			return (
				typeof item.resource === 'string' && resourcePattern.test(item.resource)
			);
		})
	);
}

function matchesSecret(
	received: string | undefined,
	secret: string | undefined,
): boolean {
	if (!received || !secret) return false;
	const actual = Buffer.from(received);
	const expected = Buffer.from(secret);
	return actual.length === expected.length && timingSafeEqual(actual, expected);
}

const subscriptionValidation: CorsairWebhook<
	MicrosoftTodoContext,
	z.infer<typeof challengeRequest>,
	z.infer<typeof challenge>
> = {
	match: (request) => Boolean(validationToken(request)),
	handler: async (_ctx, request) => {
		const token = validationToken({
			headers: request.headers,
			body: request.payload,
			query: request.query,
		});
		const parsed = challenge.safeParse({ validationToken: token });
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Microsoft validation token',
			};
		return {
			success: true,
			returnToSender: parsed.data,
			responseHeaders: { 'content-type': 'text/plain; charset=utf-8' },
			data: parsed.data,
		};
	},
};

const resourceChanged: CorsairWebhook<
	MicrosoftTodoContext,
	z.infer<typeof delivery>,
	z.infer<typeof changes>
> = {
	match: eventMatches,
	handler: async (ctx, request) => {
		const parsed = delivery.safeParse(request.payload);
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Microsoft notification',
			};
		if (
			!request.hubVerified &&
			!parsed.data.value.every((item) =>
				matchesSecret(item.clientState, ctx.key),
			)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Microsoft client state',
			};
		}
		return {
			success: true,
			data: {
				changes: parsed.data.value.map((item) => ({
					subscriptionId: item.subscriptionId,
					changeType: item.changeType,
					resourceId: item.resourceData?.id ?? undefined,
				})),
			},
		};
	},
};

export const microsofttodoWebhooks = {
	subscriptions: { subscriptionValidation },
	tasks: { changed: resourceChanged },
} as const;

export const microsofttodoWebhookSchemas = {
	'subscriptions.subscriptionValidation': {
		payload: challengeRequest,
		response: challenge,
	},
	'tasks.changed': { payload: delivery, response: changes },
};

export const matchMicrosoftTodoWebhook = (request: RawWebhookRequest) =>
	subscriptionValidation.match(request) || resourceChanged.match(request);

export function matchMicrosoftTodoWebhookTenant(request: RawWebhookRequest) {
	const parsed = delivery.safeParse(request.body);
	const subscriptionId = parsed.success
		? parsed.data.value[0]?.subscriptionId
		: undefined;
	return subscriptionId
		? { linkType: 'subscription_id', externalId: subscriptionId }
		: null;
}
