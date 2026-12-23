import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type {
	RideWithGPSContext,
	RideWithGPSPlugin,
	RideWithGPSPluginOptions,
} from './index';

// A delivery combines users and item types in one array. Only IDs, actions and RSVP state leave the handler.
const id = z.union([z.string().min(1), z.number()]);
const change = z.object({
	user_id: id,
	item_type: z.enum([
		'route',
		'trip',
		'event',
		'event_participant',
		'club_member',
		'authorization',
	]),
	action: z.string(),
	item_id: id.nullish(),
	item_user_id: id.nullish(),
	collection: z.object({ id, type: z.string().optional() }).nullish(),
	event: z.object({ id }).nullish(),
	status: z.string().nullish(),
});
const result = z.object({ notifications: z.array(change).min(1) });
const payload = z.object({
	notifications: z
		.array(change.extend({ item_url: z.string().nullish() }).loose())
		.min(1),
});
function signature(headers: RawWebhookRequest['headers']) {
	const hits = Object.entries(headers).filter(
		([k]) => k.toLowerCase() === 'x-rwgps-signature',
	);
	const value = hits[0]?.[1];
	return hits.length === 1 && typeof value === 'string' ? value : '';
}
function verify(
	headers: RawWebhookRequest['headers'],
	raw: string | undefined,
	secret: string | undefined,
) {
	const digest = signature(headers);
	if (!raw || !secret || !/^[a-f0-9]{64}$/i.test(digest)) return false;
	return timingSafeEqual(
		createHmac('sha256', secret).update(raw).digest(),
		Buffer.from(digest, 'hex'),
	);
}
// The SDK can hand the matcher a parsed body or a string.
function parse(body: unknown) {
	try {
		return result.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}
export const webhookContract = {
	verify: ({ headers, rawBody }, secret) => verify(headers, rawBody, secret),
	eventName: ({ rawBody }) => (parse(rawBody) ? 'changes.received' : null),
} satisfies PluginWebhookContract;
export const match = (request: RawWebhookRequest) =>
	!!signature(request.headers) && !!parse(request.body);
type Request = WebhookRequest<z.infer<typeof payload>>;
function select(key: string, request: Request) {
	const { user, signingKey } = JSON.parse(key || '{}') as {
		user?: string;
		signingKey?: string;
	};
	if (
		!request.hubVerified &&
		!verify(request.headers, request.rawBody, signingKey)
	)
		return;
	if (!user) return;
	const data = parse(request.rawBody ?? request.payload);
	const notifications = data?.notifications.filter(
		(n) => String(n.user_id) === user,
	);
	if (notifications?.length) return { notifications };
}
const received: CorsairWebhook<
	RideWithGPSContext,
	z.infer<typeof payload>,
	z.infer<typeof result>
> = {
	match: (request) => !!parse(request.body),
	handler: async (ctx, request) => {
		const data = select(ctx.key, request);
		return data
			? { success: true, data }
			: {
					success: false,
					statusCode: 401,
					error: 'Invalid signature or no changes for this account',
				};
	},
};
export const webhooks = { changes: { received } };
export const webhookSchemas = {
	'changes.received': {
		description:
			'Route, trip, event, RSVP, member and authorization changes in the signed batch for the configured user.',
		payload,
		response: result,
	},
};
type Hooks = RideWithGPSPlugin<RideWithGPSPluginOptions>['webhookHooks'];
// A before hook must not see the original mixed-user body. Keep the signed bytes for the handler.
export function protect(hooks: Hooks): Hooks {
	const hook = hooks?.changes?.received;
	const before = hook?.before;
	if (!before) return hooks;
	return {
		changes: {
			received: {
				...hook,
				before: async (ctx, request) => {
					const data = select(ctx.key, request);
					if (!data) return { ctx, args: request, continue: true };
					const next = await before(ctx, {
						...request,
						rawBody: undefined,
						payload: data,
					});
					return { ...next, args: request };
				},
			},
		},
	};
}
