import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { send, subscriptionRequest } from '../client';
import type {
	ChatwootContext,
	ChatwootPlugin,
	ChatwootPluginOptions,
} from '../index';

const events = {
	conversation_status_changed: 'conversation.statusChanged',
	conversation_updated: 'conversation.updated',
	conversation_created: 'conversation.created',
	contact_created: 'contact.created',
	contact_updated: 'contact.updated',
	message_created: 'message.created',
	message_updated: 'message.updated',
	webwidget_triggered: 'widget.triggered',
	inbox_created: 'inbox.created',
	inbox_updated: 'inbox.updated',
	conversation_typing_on: 'conversation.typingOn',
	conversation_typing_off: 'conversation.typingOff',
	article_created: 'article.created',
	article_updated: 'article.updated',
	article_deleted: 'article.deleted',
} as const;
type Event = keyof typeof events;
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);
const linked = z.object({ id: maybeId }).nullish().catch(undefined);
const incoming = z.object({
	event: z.string(),
	id: maybeId,
	account: linked,
	account_id: maybeId,
	conversation: linked,
	inbox: linked,
	contact: linked,
	article: linked,
	inbox_id: maybeId,
	sender: linked,
	content: z.string().nullish(),
	private: z.boolean().nullish(),
	message_type: z.union([z.string(), z.number()]).nullish(),
	attachments: z.array(z.object({ id: maybeId })).nullish(),
});
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	id: maybeId,
	accountId: maybeId,
	conversationId: maybeId,
	inboxId: maybeId,
	contactId: maybeId,
	senderId: maybeId,
	deliveryId: z.string().optional(),
	content: z.string().nullish(),
	private: z.boolean().nullish(),
	messageType: maybeId,
	attachmentIds: z.array(maybeId).optional(),
});
type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
// The selected operation validates this dynamic value at runtime.
function parse(body: unknown, headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (!Object.hasOwn(events, v.event)) return;
		const kind = v.event as Event;
		return normalized.parse({
			kind,
			id: v.id ?? v.article?.id,
			deliveryId: headers && header(headers, 'x-chatwoot-delivery'),
			accountId: v.account?.id ?? v.account_id,
			conversationId:
				v.conversation?.id ??
				(kind.startsWith('conversation_') ? v.id : undefined),
			inboxId:
				v.inbox?.id ??
				v.inbox_id ??
				(kind.startsWith('inbox_') ? v.id : undefined),
			contactId:
				v.contact?.id ?? (kind.startsWith('contact_') ? v.id : undefined),
			...(kind.startsWith('message_')
				? {
						senderId: v.sender?.id,
						content: v.content,
						private: v.private,
						messageType: v.message_type,
						attachmentIds: v.attachments?.map((a) => a.id),
					}
				: {}),
		});
	} catch {
		return;
	}
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([n]) => n.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { headers, rawBody } = request;
	const timestamp = header(headers, 'x-chatwoot-timestamp');
	const digest = /^sha256=([a-f0-9]{64})$/.exec(
		header(headers, 'x-chatwoot-signature') ?? '',
	)?.[1];
	if (
		!rawBody ||
		!secret?.trim() ||
		!timestamp ||
		!/^\d+$/.test(timestamp) ||
		Math.abs(Date.now() / 1000 - Number(timestamp)) > 300 ||
		!digest
	)
		return false;
	return (
		timingSafeEqual(
			Buffer.from(digest, 'hex'),
			createHmac('sha256', secret)
				.update(timestamp + '.' + rawBody)
				.digest(),
		) && !!parse(rawBody)
	);
}
export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'x-chatwoot-signature') && parse(req.body),
	);
}
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<ChatwootContext, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body)?.kind === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Chatwoot signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Chatwoot event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	conversation: {
		created: receive('conversation_created'),
		updated: receive('conversation_updated'),
		statusChanged: receive('conversation_status_changed'),
		typingOn: receive('conversation_typing_on'),
		typingOff: receive('conversation_typing_off'),
	},
	contact: {
		created: receive('contact_created'),
		updated: receive('contact_updated'),
	},
	message: {
		created: receive('message_created'),
		updated: receive('message_updated'),
	},
	inbox: {
		created: receive('inbox_created'),
		updated: receive('inbox_updated'),
	},
	article: {
		created: receive('article_created'),
		updated: receive('article_updated'),
		deleted: receive('article_deleted'),
	},
	widget: { triggered: receive('webwidget_triggered') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: incoming.extend({ event: z.literal(event) }),
			response: normalized,
			description:
				'Signed Chatwoot ' + event.replaceAll('_', ' ') + ' notification.',
		},
	]),
);
const hook = z.object({
	id: ref,
	name: z.string().nullish(),
	url: z.string(),
	subscriptions: z.array(z.string()),
	secret: z.string().nullish(),
	inbox: linked,
});
const subscriptions = Object.keys(events);
function marker(url: string) {
	return (
		'Corsair ' + createHash('sha256').update(url).digest('hex').slice(0, 24)
	);
}
async function owned(key: string, account_id: string) {
	const result = await subscriptionRequest(key, 'webhooks.list', {
		account_id,
	});
	return z
		.object({ payload: z.object({ webhooks: z.array(hook) }) })
		.parse(result)
		.payload.webhooks.filter((h) => h.name === marker(h.url) && !h.inbox);
}
async function remove(
	key: string,
	account_id: string,
	webhook_id: string | number,
) {
	try {
		await send(key, 'webhooks.remove', { account_id, webhook_id });
	} catch (e) {
		if (!(e instanceof ApiError && e.status === 404)) throw e;
	}
}
async function admin<T>(run: () => Promise<T>) {
	try {
		return await run();
	} catch (e) {
		if (
			e instanceof ApiError &&
			e.status === 401 &&
			e.request.url.startsWith('webhooks.')
		)
			throw new WebhookSubscribeError('needs_admin');
		if (e instanceof ApiError && e.status === 403)
			throw new WebhookSubscribeError('missing_scope', 'administrator');
		throw e;
	}
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const p = parse(req.rawBody);
		return p ? events[p.kind] : null;
	},
	async subscribe(ctx: { key: string }, { target, current }) {
		return admin(async () => {
			const profile = z
				.object({ accounts: z.array(z.object({ id: ref })) })
				.parse(await send(ctx.key, 'profile.get', {}));
			if (profile.accounts.length !== 1)
				throw new WebhookSubscribeError('not_supported');
			const account_id = String(profile.accounts[0]!.id);
			const records = await owned(ctx.key, account_id);
			// Chatwoot enforces a unique URL within an account. A replacement can
			// point at the same receiver with a distinct, nonsecret query parameter.
			const matching = records.filter((h) => {
				if (h.url === target) return true;
				const u = new URL(h.url);
				const expected = new URL(target);
				if (!u.searchParams.has('corsair_receiver')) return false;
				u.searchParams.delete('corsair_receiver');
				expected.searchParams.delete('corsair_receiver');
				return u.href === expected.href;
			});
			const same =
				matching.find(
					(h) => h.secret && account_id + ':' + h.id === current?.vendorId,
				) ?? matching.find((h) => h.secret);
			const destination = new URL(target);
			if (!same && matching.some((h) => h.url === target)) {
				let suffix = 1;
				do {
					destination.searchParams.set('corsair_receiver', String(suffix++));
				} while (matching.some((h) => h.url === destination.href));
			}
			const destinationUrl =
				same?.url ?? (matching.length ? destination.href : target);
			const legacy = subscriptions.filter(
				(event) => !event.startsWith('article_'),
			);
			const reconcile = async (wanted: string[]) => {
				const body = {
					name: marker(destinationUrl),
					url: destinationUrl,
					subscriptions: wanted,
				};
				if (same?.secret) {
					if (
						same.subscriptions.length !== wanted.length ||
						wanted.some((k) => !same.subscriptions.includes(k))
					)
						await send(ctx.key, 'webhooks.update', {
							account_id,
							webhook_id: same.id,
							body,
						});
					return same;
				}
				return z.object({ payload: z.object({ webhook: hook }) }).parse(
					await subscriptionRequest(ctx.key, 'webhooks.create', {
						account_id,
						body,
					}),
				).payload.webhook;
			};
			const made = await reconcile(subscriptions).catch((e) => {
				if (e instanceof ApiError && e.status === 422) return reconcile(legacy);
				throw e;
			});
			if (!made.secret) throw new Error('Missing Chatwoot signing secret');
			for (const old of records) {
				if (String(old.id) === String(made.id)) continue;
				if (
					!matching.includes(old) &&
					account_id + ':' + old.id !== current?.vendorId
				)
					continue;
				await remove(ctx.key, account_id, old.id);
			}
			return { vendorId: account_id + ':' + made.id, secret: made.secret };
		});
	},
	async unsubscribe(ctx: { key: string }, { vendorId }) {
		return admin(async () => {
			const parts = /^(\d+):(\d+)$/.exec(vendorId);
			if (!parts) throw new Error('Invalid Chatwoot webhook ID');
			const account_id = parts[1]!;
			try {
				if (
					(await owned(ctx.key, account_id)).some(
						(h) => String(h.id) === parts[2],
					)
				)
					await send(ctx.key, 'webhooks.remove', {
						account_id,
						webhook_id: parts[2],
					});
			} catch (e) {
				if (!(e instanceof ApiError && e.status === 404)) throw e;
			}
		});
	},
};
type Result = BeforeHookResult<ChatwootContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: ChatwootContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: ChatwootContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = ChatwootPlugin<ChatwootPluginOptions>['webhookHooks'];
export function protectHooks(hooks: SafeHooks | undefined): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => {
					const before = hook?.before;
					if (!before) return [action, hook];
					return [
						action,
						{
							...hook,
							async before(
								ctx: ChatwootContext,
								request: WebhookRequest<Incoming>,
							) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(
										request.rawBody ?? request.payload,
										request.headers,
									);
									if (
										payload &&
										events[payload.kind] === group + '.' + action
									) {
										const next = await before(ctx, {
											headers: { ...request.headers },
											query: request.query,
											payload,
										});
										const args = { ...request };
										transformed.set(args, next.args.payload);
										return { ...next, args };
									}
								}
								return { ctx, args: request, continue: true };
							},
						},
					];
				}),
			),
		]),
	) as Hooks;
}
