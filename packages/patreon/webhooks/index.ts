import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import { id } from '../endpoints/resources';
import type { PatreonContext, PatreonPluginOptions } from '../index';
import type { Trigger } from './events';
import { paths } from './events';
import { subscribe, unsubscribe } from './subscribe';

type Headers = RawWebhookRequest['headers'];
const event = z.object({
	data: z.object({
		id,
		type: z.enum(['member', 'post']),
		relationships: z
			.object({
				campaign: z
					.object({
						data: z.object({ id, type: z.literal('campaign') }).nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
});
type Event = z.infer<typeof event>;

function header(headers: Headers, name: string) {
	const values = Object.entries(headers).filter(
		([k]) => k.toLowerCase() === name,
	);
	const value = values[0]?.[1];
	return values.length === 1 && typeof value === 'string' ? value : undefined;
}

// Webhook bodies are untrusted until the event parser has checked their shape.
function parse(body: unknown) {
	try {
		return event.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return;
	}
}

// Patreon signs the exact body bytes. The header names an action but is
// outside that signature, so only route it for a matching signed resource.
function trigger(headers: Headers, payload?: Event): Trigger | undefined {
	const name = header(headers, 'x-patreon-event');
	if (!name || !Object.hasOwn(paths, name) || !payload) return;
	if (payload.data.type !== (name.startsWith('posts:') ? 'post' : 'member'))
		return;
	return name as Trigger;
}

function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	const signature = header(request.headers, 'x-patreon-signature');
	const raw = request.rawBody;
	if (
		!secret?.trim() ||
		!raw ||
		!signature ||
		!/^[a-f0-9]{32}$/i.test(signature)
	)
		return false;
	// Patreon specifies HMAC-MD5, with a hex digest, for API v2.
	const expected = createHmac('md5', secret).update(raw).digest();
	return (
		timingSafeEqual(expected, Buffer.from(signature, 'hex')) &&
		!!trigger(request.headers, parse(raw))
	);
}

export function matches({ headers, body }: RawWebhookRequest) {
	return Boolean(
		header(headers, 'x-patreon-signature') && trigger(headers, parse(body)),
	);
}
export const patreonWebhookContract = {
	verify,
	eventName: ({ headers, rawBody }) => {
		const type = trigger(headers, parse(rawBody));
		return type ? paths[type] : null;
	},
	subscribe,
	unsubscribe,
} satisfies PluginWebhookContract;

const verified = new WeakSet<WebhookRequest>();
type Receiver = CorsairWebhook<PatreonContext, Event, Event>;
function receiver(name: Trigger): Receiver {
	return {
		match: ({ headers, body }) => trigger(headers, parse(body)) === name,
		handler: async (ctx, request) => {
			const fromHook = verified.delete(request);
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Patreon signature',
				};
			const data = parse(
				fromHook ? request.payload : (request.rawBody ?? request.payload),
			);
			if (!data || trigger(request.headers, data) !== name)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Patreon event',
				};
			return { success: true, data, statusCode: 200 };
		},
	};
}

export const webhooks = {
	members: {
		created: receiver('members:create'),
		updated: receiver('members:update'),
		deleted: receiver('members:delete'),
	},
	pledges: {
		created: receiver('members:pledge:create'),
		updated: receiver('members:pledge:update'),
		deleted: receiver('members:pledge:delete'),
	},
	posts: {
		published: receiver('posts:publish'),
		updated: receiver('posts:update'),
		deleted: receiver('posts:delete'),
	},
};
function schema(description: string) {
	return { payload: event, response: event, description };
}
export const schemas = {
	'members.created': schema('A new membership was created.'),
	'members.updated': schema('A member’s details or payment status changed.'),
	'members.deleted': schema('A membership was deleted.'),
	'pledges.created': schema('A member made a new pledge.'),
	'pledges.updated': schema('A member changed their pledge.'),
	'pledges.deleted': schema('A member cancelled their pledge.'),
	'posts.published': schema('A campaign published a post.'),
	'posts.updated': schema('A campaign edited a post.'),
	'posts.deleted': schema('A campaign deleted a post.'),
};
type DeliveryResult<T> = BeforeHookResult<PatreonContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<PatreonContext, T, T>,
	hooks?: {
		before?: (
			ctx: PatreonContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: PatreonContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: PatreonContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			const signingKey = ctx.key;
			const next = await before(
				{ ...ctx },
				{
					...args,
					headers: structuredClone(args.headers),
					payload: result.data,
				},
			);
			if (next.continue === false) return next;
			// Hooks can change the payload. Keep the original signed bytes, headers and Hub provenance.
			const request = { ...args, payload: next.args.payload };
			// Hub authentication does not depend on the provider signing key.
			if (args.hubVerified === true || next.ctx.key === signingKey)
				verified.add(request);
			return { ...next, args: request };
		},
	};
}

export function authenticatedHooks(
	hooks: PatreonPluginOptions['webhookHooks'],
): PatreonPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		members: {
			created: guard(webhooks.members.created, hooks.members?.created),
			updated: guard(webhooks.members.updated, hooks.members?.updated),
			deleted: guard(webhooks.members.deleted, hooks.members?.deleted),
		},
		pledges: {
			created: guard(webhooks.pledges.created, hooks.pledges?.created),
			updated: guard(webhooks.pledges.updated, hooks.pledges?.updated),
			deleted: guard(webhooks.pledges.deleted, hooks.pledges?.deleted),
		},
		posts: {
			published: guard(webhooks.posts.published, hooks.posts?.published),
			updated: guard(webhooks.posts.updated, hooks.posts?.updated),
			deleted: guard(webhooks.posts.deleted, hooks.posts?.deleted),
		},
	};
}
