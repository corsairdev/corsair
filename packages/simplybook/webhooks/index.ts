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
import type { SimplybookContext } from '../index';
import { subscribe, unsubscribe } from './subscribe';

/** The name the plugin gives each event, by the name SimplyBook.me sends. */
const events = {
	create: 'booking.created',
	change: 'booking.changed',
	cancel: 'booking.cancelled',
	notify: 'booking.reminder',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'booking.created': 'A booking was made and confirmed.',
	'booking.changed': 'A booking was changed.',
	'booking.cancelled': 'A booking was cancelled.',
	'booking.reminder':
		'A reminder for a booking is due. Only the older Callback URL in the API settings sends this one.',
};

const id = z.union([z.string().min(1), z.number()]);
const incoming = z.looseObject({
	booking_id: id,
	company: z.string(),
	notification_type: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** Unix time in seconds. */
	webhook_timestamp: z.union([z.number(), z.string()]).nullish(),
});
// booking_hash opens the booking for whoever has it, so it stays out.
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	bookingId: id,
	company: z.string(),
	timestamp: z.number().optional(),
});

function read(value: z.output<typeof incoming>): Payload {
	const timestamp = Number(value.webhook_timestamp ?? undefined);
	return {
		event: value.notification_type,
		bookingId: value.booking_id,
		company: value.company,
		...(Number.isFinite(timestamp) && { timestamp }),
	};
}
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
	/^[a-f0-9]{64}$/.test(header(headers, 'x-signature') ?? '');

/** SimplyBook.me signs the raw body with the secret key of the company. The signed time stops an old delivery from being sent again. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const digest = header(headers, 'x-signature') ?? '';
	const { timestamp } = parse(rawBody) ?? {};
	return Boolean(
		rawBody &&
			secret.trim() &&
			/^[a-f0-9]{64}$/.test(digest) &&
			timestamp !== undefined &&
			Math.abs(Date.now() / 1000 - timestamp) <= 300 &&
			timingSafeEqual(
				Buffer.from(digest, 'hex'),
				createHmac('sha256', secret).update(rawBody).digest(),
			),
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<SimplybookContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid SimplyBook.me signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid SimplyBook.me event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	booking: {
		created: receive('create'),
		changed: receive('change'),
		cancelled: receive('cancel'),
		reminder: receive('notify'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what SimplyBook.me sends.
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
	subscribe,
	unsubscribe,
};

type Result = BeforeHookResult<SimplybookContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: SimplybookContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: SimplybookContext,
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
			async before(ctx: SimplybookContext, request: WebhookRequest<Incoming>) {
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
