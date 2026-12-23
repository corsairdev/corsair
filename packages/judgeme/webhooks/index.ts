import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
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

/** The store a delivery names, or the one in the callback URL when it names none. */
// `unknown` because the payload is untrusted JSON: decode checks it.
function storeOf(request: RawWebhookRequest | WebhookRequest<unknown>) {
	const body = decode(
		'payload' in request ? (request.rawBody ?? request.payload) : request.body,
	);
	if (!body) return undefined;
	const domain = body.shop_domain ?? request.query?.shop_domain;
	return typeof domain === 'string' &&
		/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/i.test(domain)
		? domain.toLowerCase()
		: undefined;
}

export function matchJudgeMeTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!signature(request.headers)) return null;
	const store = storeOf(request);
	return store ? { linkType: 'shop_domain', externalId: store } : null;
}

export function matchJudgeMeWebhook(request: RawWebhookRequest) {
	return matchJudgeMeTenantWebhook(request) !== null;
}

/** Why a delivery is refused, or undefined when this account may handle it. */
async function refusal(
	ctx: JudgeMeContext,
	// `unknown` because the payload is untrusted JSON: only storeOf reads it.
	request: WebhookRequest<unknown>,
): Promise<{ statusCode: number; error: string } | undefined> {
	if (request.hubVerified !== true) {
		const signed = signature(request.headers);
		if (
			!signed ||
			!ctx.key ||
			!request.rawBody ||
			!timingSafeEqual(
				signed,
				createHmac('sha256', ctx.key).update(request.rawBody).digest(),
			)
		)
			return { statusCode: 401, error: 'Invalid Judge.me signature' };
	}
	// A private token signs for one store. An app's secret signs for every store
	// that uses the app, so the delivery must also name this account's store.
	if ((ctx.options?.authType ?? 'api_key') === 'api_key') return undefined;
	const owner = await tryGetStoredKey(async () => ctx.keys?.get_shop_domain());
	const store = storeOf(request);
	// Hub picks the account itself, so there only a contradiction counts.
	if (request.hubVerified === true && (!owner || !store)) return undefined;
	return owner && owner.toLowerCase() === store
		? undefined
		: { statusCode: 403, error: 'Judge.me event belongs to a different store' };
}

const receive: CorsairWebhook<JudgeMeContext, Delivery, Delivery> = {
	match: matchJudgeMeWebhook,
	handler: async (ctx, request) => {
		const refused = await refusal(ctx, request);
		if (refused) return { success: false, ...refused };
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
				async before(ctx, request) {
					// The handler refuses the delivery; the caller's hook never sees it.
					if (!(await refusal(ctx, request))) return before(ctx, request);
					return { ctx, args: request, continue: true };
				},
			},
		},
	};
}
