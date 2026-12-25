import { createHmac, timingSafeEqual } from 'node:crypto';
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
	EztextingContext,
	EztextingPlugin,
	EztextingPluginOptions,
} from '../index';

// https://developers.eztexting.com/docs/webhooks
const events = {
	'inbound_text.received': 'messages.received',
	'keyword.opt_in': 'keywords.optedIn',
	'contact.created': 'contacts.created',
} as const;
type Event = keyof typeof events;

const text = z.string().nullish().catch(undefined);
const flag = z.boolean().nullish().catch(undefined);
const ref = z
	.union([z.string(), z.number()])
	.transform(String)
	.nullish()
	.catch(undefined);
const incoming = z.object({
	type: text,
	id: ref,
	fromNumber: text,
	toNumber: text,
	message: text,
	mediaUrl: text,
	received: text,
	optIn: flag,
	optOut: flag,
	keyword: text,
	phoneNumber: text,
	firstName: text,
	lastName: text,
	email: text,
	source: ref,
	createdAt: text,
	groups: z
		.array(z.object({ id: ref, name: text }))
		.nullish()
		.catch(undefined),
});
const normalized = z.object({
	kind: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The same when EZ Texting sends the event again. Built from the number and the time. */
	deliveryId: text,
	/** Phone number of the contact, 11 digits. */
	contactNumber: z.string(),
	/** Your number or short code. */
	userNumber: text,
	receivedAt: text,
	message: z
		.object({
			text,
			mediaUrl: text,
			/** Message ID of your send, when this text is a reply to one. */
			replyToId: text,
			optIn: flag,
			optOut: flag,
		})
		.optional(),
	keyword: text,
	contact: z
		.object({
			firstName: text,
			lastName: text,
			email: text,
			source: text,
			optOut: flag,
			groups: z.array(z.object({ id: text, name: text })).nullish(),
			createdAt: text,
		})
		.optional(),
});

// A new contact arrives as the bare contact record, without an event name.
function kindOf(value: z.output<typeof incoming>): Event | undefined {
	if (value.type)
		return Object.hasOwn(events, value.type)
			? (value.type as Event)
			: undefined;
	return value.phoneNumber && value.createdAt ? 'contact.created' : undefined;
}

const descriptions: Record<Event, string> = {
	'inbound_text.received':
		'Someone texted one of your numbers, also with STOP, HELP or a keyword.',
	'keyword.opt_in': 'Someone texted a keyword and is opted in.',
	'contact.created': 'A contact was added, in any way.',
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
		const kind = kindOf(value);
		if (!kind) return undefined;
		const contactNumber = value.fromNumber ?? value.phoneNumber;
		const at = value.received ?? value.createdAt;
		return normalized.parse({
			kind,
			deliveryId:
				contactNumber && at
					? [contactNumber, at, value.keyword].filter(Boolean).join(':')
					: undefined,
			contactNumber,
			userNumber: value.toNumber,
			receivedAt: at,
			message:
				kind === 'inbound_text.received'
					? {
							text: value.message,
							mediaUrl: value.mediaUrl,
							replyToId: value.id,
							optIn: value.optIn,
							optOut: value.optOut,
						}
					: undefined,
			keyword: value.keyword,
			contact:
				kind === 'contact.created'
					? {
							firstName: value.firstName,
							lastName: value.lastName,
							email: value.email,
							source: value.source,
							optOut: value.optOut,
							groups: value.groups,
							createdAt: value.createdAt,
						}
					: undefined,
		});
	} catch {
		return undefined;
	}
}

type Signed = { headers: RawWebhookRequest['headers']; rawBody?: string };
function verify({ headers, rawBody }: Signed, secret: string) {
	const given = Buffer.from(header(headers, 'x-signature-256') ?? '');
	if (!rawBody || !secret?.trim()) return false;
	const expected = Buffer.from(
		createHmac('sha256', secret).update(rawBody).digest('base64'),
	);
	return given.length === expected.length && timingSafeEqual(given, expected);
}

export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'x-signature-256') && parse(req.body, req.headers),
	);
}

// A before hook works on the parsed event. Its result travels to the handler here.
const transformed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<EztextingContext, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body, req.headers)?.kind === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid EZ Texting signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid EZ Texting event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	messages: {
		received: receive('inbound_text.received'),
	},
	keywords: {
		optedIn: receive('keyword.opt_in'),
	},
	contacts: {
		created: receive('contact.created'),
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

const page = z.object({
	content: z.array(
		z.object({
			id: z.union([z.string(), z.number()]).transform(String),
			type: z.string().nullish(),
			callbackUrl: z.string().nullish(),
			secret: z.string().nullish(),
		}),
	),
});

// Hub's address belongs to this connection alone, so it marks our own webhooks.
async function at(key: string, url: string) {
	const mine: z.output<typeof page>['content'] = [];
	// The totals of this list are unreliable. An empty page is the end.
	for (let n = 0; n < 50; n++) {
		const { content } = page.parse(
			await allowed('webhooks:read', () => readWebhooks(key, n)),
		);
		if (content.length === 0) return mine;
		mine.push(...content.filter((item) => item.callbackUrl === url));
	}
	// Webhooks past this point would be missed, and a missed one keeps sending.
	throw new Error('EZ Texting lists more webhooks than this setup can check.');
}

async function drop(key: string, id: string) {
	try {
		await allowed('webhooks:write', () => send(key, 'webhooks.remove', { id }));
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

async function allowed<T>(scope: string, run: () => Promise<T>) {
	try {
		return await run();
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('missing_scope', scope);
		throw error;
	}
}

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const event = parse(request.rawBody, request.headers);
		return event ? events[event.kind] : null;
	},
	async subscribe(ctx: { key: string }, { target, secret, current }) {
		const mine = await at(ctx.key, target);
		// Both lists are read first, so a failed read changes nothing.
		const old =
			current?.vendorId && current.vendorId !== target
				? await at(ctx.key, current.vendorId)
				: [];
		const kept = new Set<string>();
		for (const type of Object.keys(events)) {
			const same = mine.find(
				(item) => item.type === type && item.secret === secret,
			);
			if (same) kept.add(same.id);
			else
				await allowed('webhooks:write', () =>
					send(ctx.key, 'webhooks.create', {
						type,
						callbackUrl: target,
						secret,
					}),
				);
		}
		for (const { id } of mine) if (!kept.has(id)) await drop(ctx.key, id);
		for (const { id } of old) await drop(ctx.key, id);
		return { vendorId: target };
	},
	async unsubscribe(ctx: { key: string }, { vendorId }) {
		for (const { id } of await at(ctx.key, vendorId)) await drop(ctx.key, id);
	},
};

type Result = BeforeHookResult<EztextingContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: EztextingContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: EztextingContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = EztextingPlugin<EztextingPluginOptions>['webhookHooks'];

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
								ctx: EztextingContext,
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
