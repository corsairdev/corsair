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
import type { HyrosContext } from '../index';
import { subscriber } from './subscribe';

/** The name the plugin gives each event, by the name HYROS sends. */
const events = {
	'sale.attributed': 'sale.attributed',
	'sale.refunded': 'sale.refunded',
	'lead.opted.in': 'lead.optedIn',
	'lead.opted.in.first.time': 'lead.optedInFirstTime',
	'lead.origin.assigned': 'lead.originAssigned',
	'lead.stage.changed': 'lead.stageChanged',
	'lead.tag.added': 'lead.tagAdded',
	'lead.tag.removed': 'lead.tagRemoved',
	'call.attributed': 'call.attributed',
	'subscription.created': 'subscription.created',
	'subscription.status.changed': 'subscription.statusChanged',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'sale.attributed': 'A sale was assigned to a lead.',
	'sale.refunded': 'A sale was refunded.',
	'lead.optedIn': 'A lead opted in again.',
	'lead.optedInFirstTime': 'A lead opted in for the first time.',
	'lead.originAssigned': 'A lead was recognized as the origin of another lead.',
	'lead.stageChanged': 'The current stage of a lead changed.',
	'lead.tagAdded': 'Tags were added to a lead.',
	'lead.tagRemoved': 'Tags were removed from a lead.',
	'call.attributed': 'A sales call was assigned to a lead.',
	'subscription.created': 'A subscription was seen for the first time.',
	'subscription.statusChanged': 'The status of a subscription changed.',
};

const id = z.string().min(1);
const names = z.enum(Object.keys(events) as [Event, ...Event[]]);
const incoming = z.looseObject({
	subscriptionId: id,
	eventId: id,
	type: names,
	timestamp: z.string(),
	// Holds the record and the lead it belongs to.
	body: z.record(z.string(), z.json()),
});
const normalized = z.object({
	event: names,
	/** The same for every delivery of one event. */
	eventId: id,
	sentAt: z.string(),
	/** The webhook this came through. */
	webhookId: id,
	/** The sale, call, opt-in or subscription the event is about. */
	id: id.optional(),
	orderId: id.optional(),
	/** The examples of most lead events come without it. */
	leadId: id.optional(),
	originLeadId: id.optional(),
	productId: id.optional(),
	/** The status of a subscription. */
	status: z.string().optional(),
	fromStage: z.string().optional(),
	toStage: z.string().optional(),
	/** The tags that were added or removed. */
	tags: z.array(z.string()).optional(),
});

function read({ body, ...value }: z.output<typeof incoming>): Payload {
	const found = {
		id: body.id,
		orderId: body.orderId,
		leadId: Object(body.lead).id,
		originLeadId: Object(body.originLead).id,
		productId: Object(body.product).id,
		status: body.status,
		fromStage: body.fromStage,
		toStage: body.toStage,
		tags: body.tags,
	};
	return normalized.parse({
		event: value.type,
		eventId: value.eventId,
		sentAt: value.timestamp,
		webhookId: value.subscriptionId,
		// An odd part of a record never hides the event.
		...Object.fromEntries(
			Object.entries(found).filter(
				([, part]) =>
					(typeof part === 'string' && part) ||
					(Array.isArray(part) && part.every((tag) => typeof tag === 'string')),
			),
		),
	});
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

const SIGNATURE = /^t=(\d{1,12}),v1=([0-9a-f]{64})$/;
const marked = (headers: RawWebhookRequest['headers']) =>
	SIGNATURE.test(header(headers, 'x-hyros-signature') ?? '');

/** HYROS signs the time, a dot and the raw body. A delivery older than 5 minutes is refused, as its reference advises, so nobody can send it again. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const [, time, digest] =
		SIGNATURE.exec(header(headers, 'x-hyros-signature') ?? '') ?? [];
	return Boolean(
		rawBody &&
			secret.trim() &&
			digest &&
			Math.abs(Date.now() / 1000 - Number(time)) <= 300 &&
			timingSafeEqual(
				Buffer.from(digest, 'hex'),
				createHmac('sha256', secret).update(`${time}.${rawBody}`).digest(),
			),
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<HyrosContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid HYROS signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid HYROS event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	sale: {
		attributed: receive('sale.attributed'),
		refunded: receive('sale.refunded'),
	},
	lead: {
		optedIn: receive('lead.opted.in'),
		optedInFirstTime: receive('lead.opted.in.first.time'),
		originAssigned: receive('lead.origin.assigned'),
		stageChanged: receive('lead.stage.changed'),
		tagAdded: receive('lead.tag.added'),
		tagRemoved: receive('lead.tag.removed'),
	},
	call: { attributed: receive('call.attributed') },
	subscription: {
		created: receive('subscription.created'),
		statusChanged: receive('subscription.status.changed'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what HYROS sends.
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
	...subscriber(Object.keys(events)),
};

type Result = BeforeHookResult<HyrosContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: HyrosContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: HyrosContext,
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
			async before(ctx: HyrosContext, request: WebhookRequest<Incoming>) {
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
