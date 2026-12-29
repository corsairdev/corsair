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
import type { YouformContext } from '../index';

/** The name the plugin gives each event, by the name Youform sends. */
const events = {
	submission: 'submission.received',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'submission.received':
		'Someone sent in a form. The test Youform sends when a webhook is made looks the same and carries the newest submission, so compare submissionId with the ones you have.',
};

const id = z.union([z.string().min(1), z.number()]).transform(String);
const names = z.enum(Object.keys(events) as [Event, ...Event[]]);
// A webhook with a payload of its own sends any JSON, which is not an event here.
const incoming = z.looseObject({
	event_id: id,
	event_type: names,
	form_id: id,
	submission_id: id,
	started_at: z.string().nullish(),
	completed_at: z.string().nullish(),
});
const normalized = z.object({
	event: names,
	/** The same for every delivery of one submission event. */
	eventId: z.string(),
	/** The slug of the form. submissions.getLatest and submissions.list take it to read the answers. */
	formId: z.string(),
	submissionId: z.string(),
	startedAt: z.string().optional(),
	/** Left out for a partial submission. */
	completedAt: z.string().optional(),
});

function read(value: z.output<typeof incoming>): Payload {
	return {
		event: value.event_type,
		eventId: value.event_id,
		formId: value.form_id,
		submissionId: value.submission_id,
		...(value.started_at && { startedAt: value.started_at }),
		...(value.completed_at && { completedAt: value.completed_at }),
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

const SIGNATURE = /^[0-9a-f]{64}$/i;
// Other services use this header too, so the fields of the body decide as well.
const marked = (headers: RawWebhookRequest['headers']) =>
	SIGNATURE.test(header(headers, 'signature') ?? '');

/** Youform signs the raw body, as hex HMAC-SHA256, when the webhook has a signing secret. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const digest = header(headers, 'signature') ?? '';
	return Boolean(
		rawBody &&
			secret.trim() &&
			SIGNATURE.test(digest) &&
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
): CorsairWebhook<YouformContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Youform signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Youform event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	submission: { received: receive('submission') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Youform sends.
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

type Result = BeforeHookResult<YouformContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: YouformContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: YouformContext,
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
			async before(ctx: YouformContext, request: WebhookRequest<Incoming>) {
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
