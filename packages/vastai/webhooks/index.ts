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
import type { VastaiContext } from '../index';
import { subscribe, unsubscribe } from '../subscription';

/** The name the plugin gives each event, by the name Vast.ai sends. */
const events = {
	low_credit: 'credit.low',
	instance_created: 'instance.created',
	instance_started: 'instance.started',
	instance_stopped: 'instance.stopped',
	instance_offline: 'instance.offline',
	instance_online: 'instance.online',
	billing_failed: 'billing.failed',
	outbid: 'instance.outbid',
	upcoming_downtime: 'instance.downtimePlanned',
	machine_offline: 'machine.offline',
	machine_error: 'machine.error',
	maintenance_scheduled: 'maintenance.scheduled',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'credit.low': 'The credit of the account is below the threshold.',
	'instance.created': 'An instance was created.',
	'instance.started': 'An instance runs for the first time.',
	'instance.stopped': 'An instance was stopped. Its disk still costs money.',
	'instance.offline': 'The machine of an instance stopped answering.',
	'instance.online': 'The machine of an instance answers again.',
	'billing.failed': 'A payment for the account failed.',
	'instance.outbid':
		'An interruptible instance was paused, because someone bid more.',
	'instance.downtimePlanned':
		'Downtime that will affect an instance is coming.',
	'machine.offline': 'For hosts: a machine stopped answering.',
	'machine.error': 'For hosts: Vast.ai found a problem on a machine.',
	'maintenance.scheduled': 'Maintenance of a machine was planned.',
};

// Only the name is required: one odd field must not lose the event.
const words = z.string().nullish().catch(undefined);
const count = z.number().nullish().catch(undefined);
const incoming = z.looseObject({
	notif_type: z.enum(Object.keys(events) as [Event, ...Event[]]),
	event_id: words,
	user_id: count,
	timestamp: count,
	data_truncated: z.boolean().nullish().catch(undefined),
	// The fields differ per event and the documentation shows only those of low_credit.
	data: z.record(z.string(), z.json()).nullish().catch(undefined),
});
// Subject and message are texts for people, so they stay out.
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The same for every attempt to deliver this event. */
	eventId: words,
	/** The account of the event. */
	userId: count,
	/** Unix seconds. */
	timestamp: count,
	/** The numbers Vast.ai sends with the event, such as IDs, balance and threshold. */
	numbers: z.record(z.string(), z.number()).nullish(),
	/** True when Vast.ai left out the details because they were too large. */
	truncated: z.boolean().nullish(),
});

function read({
	notif_type,
	event_id,
	user_id,
	timestamp,
	data,
	data_truncated,
}: z.output<typeof incoming>): Payload {
	return {
		event: notif_type,
		eventId: event_id,
		userId: user_id,
		timestamp,
		numbers:
			data &&
			Object.fromEntries(
				Object.entries(data).filter(
					(one): one is [string, number] => typeof one[1] === 'number',
				),
			),
		truncated: data_truncated,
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
	Boolean(header(headers, 'x-vast-signature-256'));

/** Vast.ai signs the time and the raw body with the secret of the webhook. */
function verify(
	{ headers, rawBody }: Delivery,
	secret: string,
	at = Date.now(),
) {
	const time = header(headers, 'x-vast-timestamp') ?? '';
	const signature = header(headers, 'x-vast-signature-256') ?? '';
	if (!secret || !rawBody || !/^\d{1,12}$/.test(time)) return false;
	// An old request can be a copy that someone sends again.
	if (Math.abs(at / 1000 - Number(time)) > 300) return false;
	const expected = Buffer.from(
		`sha256=${createHmac('sha256', secret).update(`${time}.${rawBody}`).digest('hex')}`,
	);
	const given = Buffer.from(signature);
	return given.length === expected.length && timingSafeEqual(given, expected);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// When a delivery came in, and what a caller's own hook made of it, kept beside the request.
const received = new WeakMap<WebhookRequest, number>();
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<VastaiContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!(await verify(request, ctx.key, received.get(request)))
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Vast.ai signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Vast.ai event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	credit: { low: receive('low_credit') },
	instance: {
		created: receive('instance_created'),
		started: receive('instance_started'),
		stopped: receive('instance_stopped'),
		offline: receive('instance_offline'),
		online: receive('instance_online'),
		outbid: receive('outbid'),
		downtimePlanned: receive('upcoming_downtime'),
	},
	billing: { failed: receive('billing_failed') },
	machine: {
		offline: receive('machine_offline'),
		error: receive('machine_error'),
	},
	maintenance: { scheduled: receive('maintenance_scheduled') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Vast.ai sends.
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
	subscribe: (ctx, request) => subscribe(ctx.key, request, Object.keys(events)),
	unsubscribe: (ctx, { vendorId }) => unsubscribe(ctx.key, vendorId),
};

type Result = BeforeHookResult<VastaiContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: VastaiContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: VastaiContext,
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
			async before(ctx: VastaiContext, request: WebhookRequest<Incoming>) {
				// A slow hook must not make a delivery too old for the handler.
				const at = Date.now();
				const payload =
					request.hubVerified === true || (await verify(request, ctx.key, at))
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
				received.set(args, at);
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
