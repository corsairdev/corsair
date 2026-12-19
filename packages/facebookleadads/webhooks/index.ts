import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { graphId, id } from '../endpoints/resources';
import type {
	FacebookLeadAdsContext,
	FacebookLeadAdsPluginOptions,
} from '../index';

const opaque = z.string().regex(/^[!-~]+$/);
const credentials = z
	.strictObject({ pageId: id, appSecret: opaque, verifyToken: opaque })
	.refine((v) => v.appSecret !== v.verifyToken);
const change = z.object({
	field: z.literal('leadgen'),
	value: z.object({
		leadgen_id: graphId,
		form_id: graphId,
		page_id: graphId,
		created_time: z.int().nonnegative().optional(),
		ad_id: graphId.nullish(),
		adgroup_id: graphId.nullish(),
	}),
});
const event = z
	.object({
		object: z.literal('page'),
		entry: z
			.array(
				z.object({
					id: graphId,
					time: z.int().nonnegative().optional(),
					changes: z.array(change).min(1),
				}),
			)
			.min(1),
	})
	.refine((v) =>
		v.entry.every((e) =>
			e.changes.every((c) => String(c.value.page_id) === String(e.id)),
		),
	);
type Event = z.infer<typeof event>;
// Webhook bodies are untrusted until the event parser has checked their shape.
function decode(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}
function parse(value: unknown) {
	return event.safeParse(decode(value)).data;
}
function signature(headers: RawWebhookRequest['headers']) {
	const candidates = Object.entries(headers).filter(
		([k]) => k.toLowerCase() === 'x-hub-signature-256',
	);
	const sig = candidates[0]?.[1];
	return candidates.length === 1 &&
		typeof sig === 'string' &&
		/^sha256=[a-f0-9]{64}$/i.test(sig)
		? sig.slice(7)
		: undefined;
}
function equal(a: string, b: string) {
	const left = Buffer.from(a),
		right = Buffer.from(b);
	return left.length === right.length && timingSafeEqual(left, right);
}
// An app secret can sign deliveries for more than one Page. Check the signed Page IDs as well.
function verifiedEvent(
	request: Pick<WebhookRequest, 'rawBody' | 'headers'>,
	secret: string,
) {
	const sig = signature(request.headers);
	const raw = request.rawBody;
	const keys = credentials.safeParse(decode(secret)).data;
	if (!raw || !keys || !sig) return;
	const expected = createHmac('sha256', keys.appSecret).update(raw).digest();
	if (!timingSafeEqual(expected, Buffer.from(sig, 'hex'))) return;
	const data = parse(raw);
	return data?.entry.every((e) => String(e.id) === keys.pageId)
		? data
		: undefined;
}
export function matches({ headers, body }: RawWebhookRequest) {
	return Boolean(signature(headers) && parse(body));
}
export const facebookleadadsWebhookContract = {
	verify: (request, secret) => Boolean(verifiedEvent(request, secret)),
	eventName: ({ rawBody }) => (parse(rawBody) ? 'leads.created' : null),
	handshake: ({ query }, secret) => {
		const mode = query['hub.mode'],
			token = query['hub.verify_token'],
			challenge = query['hub.challenge'];
		if (mode === undefined && token === undefined && challenge === undefined)
			return null;
		const keys = credentials.safeParse(decode(secret)).data;
		if (
			!keys ||
			mode !== 'subscribe' ||
			typeof token !== 'string' ||
			!equal(token, keys.verifyToken) ||
			typeof challenge !== 'string' ||
			!/^\d{1,40}$/.test(challenge)
		)
			return { status: 403 };
		return {
			status: 200,
			body: challenge,
			headers: { 'Content-Type': 'text/plain' },
		};
	},
} satisfies PluginWebhookContract;

const created: CorsairWebhook<FacebookLeadAdsContext, Event, Event> = {
	match: ({ body }) => Boolean(parse(body)),
	handler: async (ctx, request) => {
		const data =
			request.hubVerified === true
				? parse(request.rawBody ?? request.payload)
				: verifiedEvent(request, ctx.key);
		if (!data)
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Facebook Lead Ads delivery',
			};
		return { success: true, statusCode: 200, data };
	},
};
export const webhooks = { leads: { created } };
export const schemas = {
	'leads.created': {
		payload: event,
		response: event,
		description:
			'A Page received lead submissions. Fetch answers separately with permission.',
	},
};

// Core invokes before hooks ahead of the receiver. Expose only verified IDs and keep
// the signed request intact so hook changes cannot impersonate a different Page.
export function authenticatedHooks(
	hooks: FacebookLeadAdsPluginOptions['webhookHooks'],
): FacebookLeadAdsPluginOptions['webhookHooks'] {
	const hook = hooks?.leads?.created;
	const before = hook?.before;
	if (!before) return hooks;
	return {
		leads: {
			created: {
				...hook,
				async before(ctx, args) {
					const checked = await created.handler(ctx, args);
					if (!checked.success || !checked.data) return { ctx, args };
					const result = await before(
						{ ...ctx },
						{
							payload: checked.data,
							headers: {},
							hubVerified: args.hubVerified,
						},
					);
					if (result.continue === false) return result;
					return { ...result, args };
				},
			},
		},
	};
}
