import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { InternalJudgeMePlugin, JudgeMeContext } from '../index';

const delivery = z.looseObject({
	shop_domain: z.string().nullish(),
	review: z
		.looseObject({
			id: z.number().nullish(),
			rating: z.number().nullish(),
			title: z.string().nullish(),
			body: z.string().nullish(),
		})
		.nullish(),
});
type Delivery = z.infer<typeof delivery>;

function signature(headers: RawWebhookRequest['headers']) {
	const value = Object.entries(headers).find(([key]) =>
		/^(?:x-)?judgeme-hmac-sha256$/i.test(key),
	)?.[1];
	return typeof value === 'string' && /^[a-f0-9]{64}$/i.test(value)
		? Buffer.from(value, 'hex')
		: undefined;
}

function decode(body: unknown) {
	try {
		return delivery.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		).data;
	} catch {
		return undefined;
	}
}

export function matchJudgeMeTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!signature(request.headers)) return null;
	const body = decode(request.body);
	if (!body) return null;
	const domain = body.shop_domain ?? request.query?.shop_domain;
	return typeof domain === 'string' &&
		/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/i.test(domain)
		? { linkType: 'shop_domain', externalId: domain.toLowerCase() }
		: null;
}

export function matchJudgeMeWebhook(request: RawWebhookRequest) {
	return matchJudgeMeTenantWebhook(request) !== null;
}

const receive: CorsairWebhook<JudgeMeContext, Delivery, Delivery> = {
	match: matchJudgeMeWebhook,
	handler: async (ctx, request) => {
		const signed = signature(request.headers);
		if (
			request.hubVerified !== true &&
			(!signed ||
				!ctx.key ||
				!request.rawBody ||
				!timingSafeEqual(
					signed,
					createHmac('sha256', ctx.key).update(request.rawBody).digest(),
				))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Judge.me signature',
			};
		}
		const data = decode(request.rawBody ?? request.payload);
		return data
			? { success: true, data }
			: { success: false, statusCode: 400, error: 'Invalid Judge.me delivery' };
	},
};

export const judgemeWebhooks = { events: { receive } };
export const judgemeWebhookSchemas = {
	'events.receive': {
		description: 'Signed Judge.me review and widget notification.',
		payload: delivery,
		response: delivery,
	},
};

type Hooks = InternalJudgeMePlugin['webhookHooks'];

export function protectJudgeMeWebhookHooks(hooks: Hooks): Hooks {
	const receiveHook = hooks?.events?.receive;
	const before = receiveHook?.before;
	if (!before) return hooks;
	return {
		events: {
			receive: {
				...receiveHook,
				before(ctx, request) {
					const signed = signature(request.headers);
					if (
						request.hubVerified === true ||
						(signed &&
							ctx.key &&
							request.rawBody &&
							timingSafeEqual(
								signed,
								createHmac('sha256', ctx.key).update(request.rawBody).digest(),
							))
					) {
						return before(ctx, request);
					}
					return { ctx, args: request, continue: true };
				},
			},
		},
	};
}
