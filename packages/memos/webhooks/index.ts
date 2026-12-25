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
import type { MemosContext } from '../index';
import { subscribe, unsubscribe } from '../subscribe';

/** The name the plugin gives each event, by the name Memos sends. */
const events = {
	'memos.memo.created': 'memo.created',
	'memos.memo.updated': 'memo.updated',
	'memos.memo.deleted': 'memo.deleted',
	'memos.memo.comment.created': 'comment.created',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'memo.created':
		'You wrote a memo. A comment does not count. memos.get with the name gives the text.',
	'memo.updated':
		'A memo or comment of yours changed. memos.get with the name gives the text.',
	'memo.deleted':
		'A memo or comment of yours was deleted, with the comments under it.',
	'comment.created':
		'A memo of yours got a comment, from you or someone else. memos.get with the name gives the text.',
};

// Only the name of the event and of the memo are required: one odd field must not lose the event.
const words = z.string().nullish().catch(undefined);
// Deliveries carry numbers where the API has words, and times as seconds.
const AUDIENCE = ['', 'PRIVATE', 'PROTECTED', 'PUBLIC', 'SPACE'];
const STATE = ['', 'NORMAL', 'ARCHIVED'];
const number = z.number().int().nullish().catch(undefined);
const time = z.looseObject({ seconds: z.number() }).nullish().catch(undefined);
const iso = (value: z.output<typeof time>) => {
	const at = value && new Date(value.seconds * 1000);
	return at && !Number.isNaN(at.getTime()) ? at.toISOString() : undefined;
};
const incoming = z.looseObject({
	activityType: z.enum(Object.keys(events) as [Event, ...Event[]]),
	memo: z.looseObject({
		name: z.string().min(1),
		creator: words,
		parent: words,
		space: words,
		visibility: number,
		state: number,
		create_time: time,
		update_time: time,
	}),
});
// The text and the tags stay out.
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** Such as memos/abc. Of a comment it is the comment itself. */
	memo: z.string(),
	/** The memo it comments on. */
	parent: words,
	/** Who wrote it, such as users/sam. */
	creator: words,
	space: words,
	/** PRIVATE, SPACE, PROTECTED or PUBLIC. */
	visibility: words,
	/** NORMAL or ARCHIVED. */
	state: words,
	createTime: words,
	updateTime: words,
});

function read({ activityType, memo }: z.output<typeof incoming>): Payload {
	const { name, parent, creator, space, visibility, state } = memo;
	return {
		event: activityType,
		memo: name,
		parent,
		creator,
		space,
		visibility: AUDIENCE[visibility ?? 0] || undefined,
		state: STATE[state ?? 0] || undefined,
		createTime: iso(memo.create_time),
		updateTime: iso(memo.update_time),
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
	Boolean(header(headers, 'webhook-signature'));

/** Deliveries older or newer than this are refused, so a copied one cannot be sent again later. */
const SECONDS = 5 * 60;

/** Memos signs with the Standard Webhooks scheme. A secret without whsec_ is the key as it is. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const id = header(headers, 'webhook-id');
	const time = header(headers, 'webhook-timestamp') ?? '';
	const signatures = header(headers, 'webhook-signature');
	if (!secret || !rawBody || !id || !signatures || !/^\d+$/.test(time))
		return false;
	if (Math.abs(Date.now() / 1000 - Number(time)) > SECONDS) return false;
	const key = secret.startsWith('whsec_')
		? Buffer.from(secret.slice(6), 'base64')
		: secret;
	const expected = createHmac('sha256', key)
		.update(`${id}.${time}.${rawBody}`)
		.digest();
	return signatures.split(' ').some((signature) => {
		const sent = Buffer.from(/^v1,(.+)$/.exec(signature)?.[1] ?? '', 'base64');
		return sent.length === expected.length && timingSafeEqual(sent, expected);
	});
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<MemosContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Memos signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Memos event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	memo: {
		created: receive('memos.memo.created'),
		updated: receive('memos.memo.updated'),
		deleted: receive('memos.memo.deleted'),
	},
	comment: { created: receive('memos.memo.comment.created') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Memos sends.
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

type Result = BeforeHookResult<MemosContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: MemosContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: MemosContext,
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
			async before(ctx: MemosContext, request: WebhookRequest<Incoming>) {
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
