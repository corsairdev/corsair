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
import type { Unchecked } from '../client';
import { readWebhooks, send } from '../client';
import type {
	TawktoContext,
	TawktoPlugin,
	TawktoPluginOptions,
} from '../index';

// https://developer.tawk.to/webhooks/
const events = {
	'chat:start': 'chat.started',
	'chat:end': 'chat.ended',
	'chat:transcript_created': 'chat.transcriptCreated',
	'ticket:create': 'ticket.created',
} as const;
type Event = keyof typeof events;

const text = z.string().nullish().catch(undefined);
const sender = z
	.object({ type: text, t: text, id: text, n: text })
	.nullish()
	.catch(undefined);
const attachment = z.object({
	content: z
		.object({
			file: z
				.object({ url: text, name: text, mimeType: text })
				.nullish()
				.catch(undefined),
		})
		.nullish()
		.catch(undefined),
});
const incoming = z.object({
	event: z.string(),
	chatId: text,
	time: text,
	property: z.object({ id: text, name: text }).nullish().catch(undefined),
	message: z.object({ text, type: text, sender }).nullish().catch(undefined),
	visitor: z
		.object({ name: text, email: text, city: text, country: text })
		.nullish()
		.catch(undefined),
	chat: z
		.object({
			id: text,
			visitor: z.object({ name: text, email: text }).nullish().catch(undefined),
			messages: z
				.array(
					z.object({
						msg: text,
						type: text,
						time: text,
						sender,
						attchs: z.array(attachment).nullish().catch(undefined),
					}),
				)
				.nullish()
				.catch(undefined),
		})
		.nullish()
		.catch(undefined),
	requester: z.object({ name: text, email: text }).nullish().catch(undefined),
	ticket: z
		.object({
			id: text,
			humanId: z.union([z.number(), z.string()]).nullish().catch(undefined),
			subject: text,
			message: text,
		})
		.nullish()
		.catch(undefined),
});
const message = z.object({
	text,
	type: text,
	time: text,
	senderType: text,
	senderId: text,
	senderName: text,
	files: z
		.array(z.object({ url: text, name: text, mimeType: text }))
		.optional(),
});
const normalized = z.object({
	kind: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** Stays the same when tawk.to sends the event again. */
	deliveryId: z.string().optional(),
	time: text,
	propertyId: text,
	chatId: text,
	ticketId: text,
	ticketNumber: z.union([z.number(), z.string()]).nullish(),
	subject: text,
	message: message.optional(),
	messages: z.array(message).optional(),
	/** Who wrote: the name and email the visitor gave. */
	from: z.object({ name: text, email: text }).optional(),
});

const descriptions: Record<Event, string> = {
	'chat:start': 'A visitor or agent sent the first message of a chat.',
	'chat:end': 'A chat ended.',
	'chat:transcript_created': 'The transcript of a finished chat is ready.',
	'ticket:create': 'A ticket was created.',
};
type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;

function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}

// A delivery is untrusted input until this schema accepts it.
function parse(
	body: Unchecked,
	headers: RawWebhookRequest['headers'] = {},
): Payload | undefined {
	try {
		const value = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (!Object.hasOwn(events, value.event)) return undefined;
		const from = value.visitor ?? value.chat?.visitor ?? value.requester;
		return normalized.parse({
			kind: value.event,
			deliveryId: header(headers, 'x-hook-event-id'),
			time: value.time,
			propertyId: value.property?.id,
			chatId: value.chatId ?? value.chat?.id,
			ticketId: value.ticket?.id,
			ticketNumber: value.ticket?.humanId,
			subject: value.ticket?.subject,
			message: value.message
				? {
						text: value.message.text,
						type: value.message.type,
						senderType: value.message.sender?.type,
					}
				: value.ticket
					? { text: value.ticket.message }
					: undefined,
			messages: value.chat?.messages?.map((item) => ({
				text: item.msg,
				type: item.type,
				time: item.time,
				senderType: item.sender?.t,
				senderId: item.sender?.id,
				senderName: item.sender?.n,
				files: item.attchs?.flatMap(({ content }) => content?.file ?? []),
			})),
			from: from && { name: from.name, email: from.email },
		});
	} catch {
		return undefined;
	}
}

type Signed = { headers: RawWebhookRequest['headers']; rawBody?: string };
function verify({ headers, rawBody }: Signed, secret: string) {
	const signature = header(headers, 'x-tawk-signature');
	if (!rawBody || !secret?.trim() || !/^[a-f0-9]{40}$/.test(signature ?? ''))
		return false;
	// tawk.to signs the raw body with HMAC-SHA1 and sends lowercase hex.
	return timingSafeEqual(
		Buffer.from(signature!, 'hex'),
		createHmac('sha1', secret).update(rawBody).digest(),
	);
}

export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'x-tawk-signature') && parse(req.body, req.headers),
	);
}

// A before hook works on the parsed event. Its result travels to the handler here.
const transformed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<TawktoContext, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body, req.headers)?.kind === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid tawk.to signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid tawk.to event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	chat: {
		started: receive('chat:start'),
		ended: receive('chat:end'),
		transcriptCreated: receive('chat:transcript_created'),
	},
	ticket: {
		created: receive('ticket:create'),
	},
};

// A before hook receives the event as this plugin reads it, not the raw delivery.
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: normalized.extend({ kind: z.literal(event as Event) }),
			response: normalized.extend({ kind: z.literal(event as Event) }),
			description: descriptions[event as Event],
		},
	]),
);

const hook = z.object({
	hookId: z.string(),
	name: z.string().nullish(),
	url: z.string().nullish(),
	events: z.array(z.string()).nullish(),
	enabled: z.boolean().nullish(),
	secretKey: z.string().nullish(),
});
const wanted = Object.keys(events);
// Marks the webhooks Corsair made, so it never touches one a person added.
const marker = (url: string) =>
	'Corsair ' + createHash('sha256').update(url).digest('hex').slice(0, 24);

async function own(key: string, propertyId: string) {
	const reply = z
		.object({ data: z.object({ hooks: z.array(hook) }) })
		.parse(await readWebhooks(key, propertyId));
	return reply.data.hooks.filter((h) => h.url && h.name === marker(h.url));
}

async function drop(key: string, propertyId: string, hookId: string) {
	try {
		await send(key, 'webhooks.remove', { propertyId, hookId });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

async function allowed<T>(run: () => Promise<T>) {
	try {
		return await run();
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('missing_scope', 'webhooks_manage');
		throw error;
	}
}

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const event = parse(request.rawBody, request.headers);
		return event ? events[event.kind] : null;
	},
	subscribe(ctx: { key: string }, { target, resource, current }) {
		return allowed(async () => {
			let propertyId = resource;
			if (!propertyId) {
				const { data } = z
					.object({ data: z.array(z.object({ propertyId: z.string() })) })
					.parse(await send(ctx.key, 'properties.list', {}));
				// A webhook belongs to one property. With several, a person has to choose.
				if (data.length !== 1)
					throw new WebhookSubscribeError(
						'not_supported',
						undefined,
						'This account has ' +
							data.length +
							' properties. Choose one, or add the webhook in tawk.to.',
					);
				propertyId = data[0]!.propertyId;
			}
			const mine = await own(ctx.key, propertyId);
			let kept = mine.find((h) => h.url === target && h.secretKey);
			if (
				kept &&
				(kept.enabled === false ||
					wanted.some((event) => !kept?.events?.includes(event)))
			)
				await send(ctx.key, 'webhooks.update', {
					hookId: kept.hookId,
					propertyId,
					config: { url: target, events: wanted, enabled: true },
				});
			if (!kept) {
				const made = z.object({ data: z.object({ hookId: z.string() }) }).parse(
					await send(ctx.key, 'webhooks.create', {
						propertyId,
						events: wanted,
						url: target,
						enabled: true,
						name: marker(target),
					}),
				);
				// Creating returns only the ID. The secret comes from a second read.
				try {
					kept = (await own(ctx.key, propertyId)).find(
						(h) => h.hookId === made.data.hookId,
					);
					if (!kept?.secretKey)
						throw new Error(
							'tawk.to returned no signing secret for the webhook.',
						);
				} catch (error) {
					// Without its secret the new webhook is of no use. The first fault is the one to report.
					await drop(ctx.key, propertyId, made.data.hookId).catch(() => {});
					throw error;
				}
			}
			const old = new Set(
				mine.filter((h) => h.url === target).map((h) => h.hookId),
			);
			old.delete(kept.hookId);
			// The new webhook works, so a failed cleanup must not lose its secret.
			for (const hookId of old)
				await drop(ctx.key, propertyId, hookId).catch(() => {});
			// By ID, so a replaced webhook stops too when it was renamed or is on another property.
			const [before, replaced] = current?.vendorId.split(':') ?? [];
			if (before && replaced && replaced !== kept.hookId && !old.has(replaced))
				await drop(ctx.key, before, replaced).catch(() => {});
			return {
				vendorId: propertyId + ':' + kept.hookId,
				secret: kept.secretKey ?? undefined,
			};
		});
	},
	unsubscribe(ctx: { key: string }, { vendorId }) {
		return allowed(async () => {
			const [propertyId, hookId] = vendorId.split(':');
			if (!propertyId || !hookId) throw new Error('Invalid tawk.to webhook ID');
			// By ID, so a webhook someone renamed in tawk.to stops too.
			await drop(ctx.key, propertyId, hookId);
		});
	},
};

type Result = BeforeHookResult<TawktoContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: TawktoContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: TawktoContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = TawktoPlugin<TawktoPluginOptions>['webhookHooks'];

/** Runs a caller's hooks on verified, parsed events only. */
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
								ctx: TawktoContext,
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
