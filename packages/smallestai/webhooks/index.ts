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
import type { SmallestaiContext } from '../index';

/** The name the plugin gives each event, by the name Smallest AI sends. */
const events = {
	'pre-conversation': 'call.started',
	'post-conversation': 'call.ended',
	'analytics-completed': 'call.analyzed',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'call.started': 'A call or chat with an agent began.',
	'call.ended':
		'A call or chat ended. calls.get with the callId gives the transcript and result.',
	'call.analyzed':
		'The questions about a call are answered. calls.get with the callId gives the answers.',
};

// Only the event and the call are required: one odd field must not lose the event.
const words = z.string().nullish().catch(undefined);
const incoming = z.looseObject({
	id: words,
	metadata: z.looseObject({
		eventType: z.enum(Object.keys(events) as [Event, ...Event[]]),
		callId: z.string().min(1),
		agentId: words,
		conversationType: words,
	}),
});
// Phone numbers, transcripts and recordings stay out.
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The same on every retry and in a copy that is sent again, so use it to drop repeats. */
	id: words,
	callId: z.string(),
	agentId: words,
	/** telephonyInbound, telephonyOutbound, webcall or chat. */
	conversationType: words,
});

const read = ({ id, metadata }: z.output<typeof incoming>): Payload => ({
	event: metadata.eventType,
	id,
	callId: metadata.callId,
	agentId: metadata.agentId,
	conversationType: metadata.conversationType,
});
type Incoming = z.input<typeof incoming>;
type Payload = z.output<typeof normalized>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	// A header sent twice could show one value to the check and another to the reader.
	const value = found.length === 1 ? found[0]![1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

// A delivery is untrusted until its signature and shape have been checked.
function parse(body: unknown): Payload | undefined {
	try {
		const value = incoming.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return value.success ? read(value.data) : undefined;
	} catch {
		return undefined;
	}
}

type Delivery = { headers: RawWebhookRequest['headers']; rawBody?: string };

const marked = (headers: RawWebhookRequest['headers']) =>
	Boolean(
		header(headers, 'webhook-signature') ?? header(headers, 'x-signature'),
	);

/** With Webhook-Signature, deliveries older or newer than this are refused. X-Signature carries no time, so `id` has to be used to drop repeats. */
const SECONDS = 5 * 60;

function same(sent: string | undefined, secret: string, content: string) {
	if (!sent || !/^[0-9a-f]{64}$/i.test(sent)) return false;
	const expected = createHmac('sha256', secret).update(content).digest();
	return timingSafeEqual(Buffer.from(sent, 'hex'), expected);
}

/** Webhook-Signature is `t=<seconds>,v1=<hex>`, with one v1 for each secret while a new one takes over. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	if (!secret || !rawBody) return false;
	const names = Object.keys(headers).map((name) => name.toLowerCase());
	// Organizations on the older webhooks get only X-Signature, over the body alone.
	if (!names.includes('webhook-signature'))
		return same(header(headers, 'x-signature'), secret, rawBody);
	const parts = (header(headers, 'webhook-signature') ?? '')
		.split(',')
		.map((part) => part.trim());
	const time = parts.find((part) => part.startsWith('t='))?.slice(2) ?? '';
	if (
		!/^\d+$/.test(time) ||
		Math.abs(Date.now() / 1000 - Number(time)) > SECONDS
	)
		return false;
	return parts.some(
		(part) =>
			part.startsWith('v1=') &&
			same(part.slice(3), secret, `${time}.${rawBody}`),
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<SmallestaiContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Smallest AI signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Smallest AI event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	call: {
		started: receive('pre-conversation'),
		ended: receive('post-conversation'),
		analyzed: receive('analytics-completed'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Smallest AI sends.
			payload: normalized.extend({ event: z.literal(event as Event) }),
			response: normalized,
			description: descriptions[path],
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.rawBody);
		return data ? events[data.event] : null;
	},
};

type Result = BeforeHookResult<SmallestaiContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: SmallestaiContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: SmallestaiContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: Hook;
	};
};
type HookMap = Record<string, Record<string, Hook | undefined> | undefined>;

/** Runs a caller's `before` hook only on a delivery whose signature holds, and only with its normalized fields. */
export function protectHooks(hooks: SafeHooks | undefined) {
	const guard = (path: string, hook: Hook | undefined) => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			async before(ctx: SmallestaiContext, request: WebhookRequest<Incoming>) {
				const payload =
					request.hubVerified === true || (await verify(request, ctx.key))
						? parse(request.rawBody ?? request.payload)
						: undefined;
				if (!payload || events[payload.event] !== path)
					return { ctx, args: request, continue: true };
				const next = await before(ctx, {
					headers: { ...request.headers },
					query: request.query,
					payload,
				});
				const args = { ...request };
				changed.set(args, normalized.parse(next.args.payload));
				return { ...next, args };
			},
		};
	};
	return (
		hooks &&
		Object.fromEntries(
			Object.entries(hooks as HookMap).map(([group, actions]) => [
				group,
				Object.fromEntries(
					Object.entries(actions ?? {}).map(([name, hook]) => [
						name,
						guard(`${group}.${name}`, hook),
					]),
				),
			]),
		)
	);
}
