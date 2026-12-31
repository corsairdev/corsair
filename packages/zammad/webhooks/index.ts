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
import type { ZammadContext } from '../index';

/** The name the plugin gives each event, by the name Zammad sends. */
const events = {
	ticket: 'ticket.triggered',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'ticket.triggered':
		'A trigger or scheduler job of your Zammad sent a ticket. tickets.get and articles.get with the ids give the rest.',
};

// Only the id of the ticket is required: one odd field must not lose the event.
const ref = z.union([z.number(), z.string()]).nullish().catch(undefined);
const words = z.string().nullish().catch(undefined);
const incoming = z.looseObject({
	ticket: z.looseObject({
		id: z.number(),
		number: words,
		state: words,
		state_id: ref,
		priority_id: ref,
		group_id: ref,
		owner_id: ref,
		customer_id: ref,
		organization_id: ref,
		article_count: z.number().nullish().catch(undefined),
		created_at: words,
		updated_at: words,
	}),
	article: z
		.looseObject({
			id: ref,
			type: words,
			sender: words,
			internal: z.boolean().nullish().catch(undefined),
		})
		.nullish()
		.catch(undefined),
});
// The title, the text and the people stay out.
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	ticketId: z.number(),
	/** The number people see. */
	number: words,
	/** Name of the state, such as open. */
	state: words,
	stateId: ref,
	priorityId: ref,
	groupId: ref,
	ownerId: ref,
	customerId: ref,
	organizationId: ref,
	articleCount: z.number().nullish(),
	createdAt: words,
	updatedAt: words,
	/** The newest entry when the trigger ran. */
	articleId: ref,
	articleType: words,
	/** Agent, Customer or System. */
	articleSender: words,
	articleInternal: z.boolean().nullish(),
});

function read({ ticket, article }: z.output<typeof incoming>): Payload {
	return {
		event: 'ticket',
		ticketId: ticket.id,
		number: ticket.number,
		state: ticket.state,
		stateId: ticket.state_id,
		priorityId: ticket.priority_id,
		groupId: ticket.group_id,
		ownerId: ticket.owner_id,
		customerId: ticket.customer_id,
		organizationId: ticket.organization_id,
		articleCount: ticket.article_count,
		createdAt: ticket.created_at,
		updatedAt: ticket.updated_at,
		articleId: article?.id,
		articleType: article?.type,
		articleSender: article?.sender,
		articleInternal: article?.internal,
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

// GitHub names its signature the same way, so the header with the trigger counts too.
const marked = (headers: RawWebhookRequest['headers']) =>
	Boolean(
		header(headers, 'x-hub-signature-256') &&
			header(headers, 'x-zammad-delivery'),
	);

/** Zammad signs the raw body with the signature token of the webhook. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const digest = /^sha256=([a-f0-9]{64})$/i.exec(
		header(headers, 'x-hub-signature-256') ?? '',
	)?.[1];
	return Boolean(
		secret &&
			rawBody &&
			digest &&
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
): CorsairWebhook<ZammadContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Zammad signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Zammad event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	ticket: { triggered: receive('ticket') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Zammad sends.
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

type Result = BeforeHookResult<ZammadContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: ZammadContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: ZammadContext,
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
			async before(ctx: ZammadContext, request: WebhookRequest<Incoming>) {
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
