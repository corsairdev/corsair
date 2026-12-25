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
import type { FireflyIIIContext } from '../index';
import { subscribe, unsubscribe } from '../subscribe';
import type { Raw } from '../transport';

/** The name the plugin gives each event, by the name Firefly III sends. */
const events = {
	STORE_TRANSACTION: 'transaction.created',
	UPDATE_TRANSACTION: 'transaction.updated',
	DESTROY_TRANSACTION: 'transaction.deleted',
	STORE_BUDGET: 'budget.created',
	UPDATE_BUDGET: 'budget.updated',
	STORE_UPDATE_BUDGET_LIMIT: 'budget.limitChanged',
	DESTROY_BUDGET: 'budget.deleted',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'transaction.created':
		'A transaction was recorded. transactions.get gives the rest.',
	'transaction.updated':
		'A transaction or one of its splits changed. transactions.get gives the rest.',
	'transaction.deleted': 'A transaction was deleted.',
	'budget.created': 'A budget was made. budgets.get gives the rest.',
	'budget.updated': 'A budget changed. budgets.get gives the rest.',
	'budget.limitChanged':
		'The amount of a budget for a period was set, changed or deleted.',
	'budget.deleted':
		'A budget was deleted. The server sends this one together with the next event.',
};

// Only the event and the id are required: one odd field must not lose the event.
const text = z.string().min(1).optional().catch(undefined);
// A transaction has a number for an id and a budget a text.
const id = z.union([z.string().min(1), z.number().int()]).transform(String);
const incoming = z.looseObject({
	trigger: z.enum(Object.keys(events) as [Event, ...Event[]]),
	uuid: text,
	content: z.looseObject({
		id,
		transactions: z
			.array(
				z.looseObject({ transaction_journal_id: id, type: text, date: text }),
			)
			.optional()
			.catch(undefined),
	}),
});
// Amounts, names and notes stay out.
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The same for a repeated delivery. */
	uuid: text,
	/** Id of the transaction or budget. */
	id: z.string(),
	/** Of a transaction: its splits. */
	splits: z
		.array(
			z.object({ transaction_journal_id: z.string(), type: text, date: text }),
		)
		.optional(),
});

function read({ trigger, uuid, content }: z.output<typeof incoming>): Payload {
	return {
		event: trigger,
		uuid,
		id: content.id,
		splits: content.transactions?.map(
			({ transaction_journal_id, type, date }) => ({
				transaction_journal_id,
				type,
				date,
			}),
		),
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
function parse(body: Raw): Payload | undefined {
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

const SIGNED = /^t=(\d+),v1=([0-9a-f]{64})$/;
const marked = (headers: RawWebhookRequest['headers']) =>
	SIGNED.test(header(headers, 'signature') ?? '') &&
	/^FireflyIII\//.test(header(headers, 'user-agent') ?? '');

/** Deliveries older or newer than this are refused, so a copied one cannot be sent again later. */
const SECONDS = 5 * 60;

function verify({ headers, rawBody }: Delivery, secret: string) {
	const [, time, sent] = SIGNED.exec(header(headers, 'signature') ?? '') ?? [];
	if (!secret || !rawBody || !time || !sent) return false;
	if (Math.abs(Date.now() / 1000 - Number(time)) > SECONDS) return false;
	const expected = createHmac('sha3-256', secret)
		.update(`${time}.${rawBody}`)
		.digest();
	return timingSafeEqual(Buffer.from(sent, 'hex'), expected);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<FireflyIIIContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Firefly III signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Firefly III event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	transaction: {
		created: receive('STORE_TRANSACTION'),
		updated: receive('UPDATE_TRANSACTION'),
		deleted: receive('DESTROY_TRANSACTION'),
	},
	budget: {
		created: receive('STORE_BUDGET'),
		updated: receive('UPDATE_BUDGET'),
		limitChanged: receive('STORE_UPDATE_BUDGET_LIMIT'),
		deleted: receive('DESTROY_BUDGET'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Firefly III sends.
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

type Result = BeforeHookResult<FireflyIIIContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: FireflyIIIContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: FireflyIIIContext,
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
			async before(ctx: FireflyIIIContext, request: WebhookRequest<Incoming>) {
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
