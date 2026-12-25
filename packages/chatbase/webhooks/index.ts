import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { Unchecked } from '../client';
import type {
	ChatbaseContext,
	ChatbasePlugin,
	ChatbasePluginOptions,
} from '../index';

// https://www.chatbase.com/docs/developer-guides/webhooks
const events = {
	'leads.submit': 'leads.submitted',
	'collect_data.submit': 'data.collected',
	'custom_form.submit': 'forms.submitted',
	'phone_call.summary': 'calls.summarized',
} as const;
type Event = keyof typeof events;

const text = z.string().nullish().catch(undefined);
// Customers name these fields, so any key and value can come.
const fields = z.record(z.string(), z.json()).nullish().catch(undefined);
const incoming = z.object({
	eventType: z.string(),
	chatbotId: z.string(),
	payload: z.object({
		conversationId: text,
		customerName: text,
		customerEmail: text,
		customerPhone: text,
		customFields: fields,
		data: fields,
		error: text,
		callSummary: text,
		duration: z.number().nullish().catch(undefined),
		callerNumber: text,
		calledNumber: text,
	}),
});
const normalized = z.object({
	kind: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** Stays the same when Chatbase sends the same content again. */
	deliveryId: z.string(),
	agentId: z.string(),
	conversationId: text,
	/** Name of the action or form, for data and form events. */
	action: text,
	name: text,
	email: text,
	phone: text,
	/** The answers, by field name. */
	fields,
	/** Set when a file in the form could not be uploaded. */
	error: text,
	summary: text,
	/** Length of the call in seconds. */
	duration: z.number().nullish(),
	callerNumber: text,
	calledNumber: text,
});

const descriptions: Record<Event, string> = {
	'leads.submit': 'A visitor left their name, email address or phone number.',
	'collect_data.submit': 'A visitor answered a Collect Data action.',
	'custom_form.submit': 'A visitor sent a custom form.',
	'phone_call.summary':
		'A phone call with the agent ended and its summary is ready.',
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
		// Two event types start with the name of the action: "order_collect_data.submit".
		const [, action, kind] =
			/^(?:(.*)_)?((?:collect_data|custom_form)\.submit)$/s.exec(
				value.eventType,
			) ?? [undefined, undefined, value.eventType];
		if (!kind || !Object.hasOwn(events, kind)) return undefined;
		const { payload } = value;
		return normalized.parse({
			kind,
			deliveryId: createHash('sha256')
				.update(JSON.stringify([value.chatbotId, value.eventType, payload]))
				.digest('hex')
				.slice(0, 32),
			agentId: value.chatbotId,
			conversationId: payload.conversationId,
			action,
			name: payload.customerName,
			email: payload.customerEmail,
			phone: payload.customerPhone,
			fields: payload.customFields ?? payload.data,
			error: payload.error,
			summary: payload.callSummary,
			duration: payload.duration,
			callerNumber: payload.callerNumber,
			calledNumber: payload.calledNumber,
		});
	} catch {
		return undefined;
	}
}

type Signed = { headers: RawWebhookRequest['headers']; rawBody?: string };
function verify({ headers, rawBody }: Signed, secret: string) {
	const signature = header(headers, 'x-chatbase-signature');
	if (!rawBody || !/^[a-f0-9]{40}$/.test(signature ?? '')) return false;
	const received = Buffer.from(signature!, 'hex');
	// Chatbase signs the raw body with HMAC-SHA1 and sends lowercase hex.
	// Each webhook can have its own secret, so several fit in the stored value.
	return (secret ?? '')
		.split(/[\s,]+/)
		.filter(Boolean)
		.some((one) =>
			timingSafeEqual(
				received,
				createHmac('sha1', one).update(rawBody).digest(),
			),
		);
}

export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'x-chatbase-signature') && parse(req.body, req.headers),
	);
}

// A before hook works on the parsed event. Its result travels to the handler here.
const transformed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<ChatbaseContext, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body, req.headers)?.kind === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Chatbase signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Chatbase event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	leads: {
		submitted: receive('leads.submit'),
	},
	data: {
		collected: receive('collect_data.submit'),
	},
	forms: {
		submitted: receive('custom_form.submit'),
	},
	calls: {
		summarized: receive('phone_call.summary'),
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

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const event = parse(request.rawBody, request.headers);
		return event ? events[event.kind] : null;
	},
};

type Result = BeforeHookResult<ChatbaseContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: ChatbaseContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: ChatbaseContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = ChatbasePlugin<ChatbasePluginOptions>['webhookHooks'];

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
								ctx: ChatbaseContext,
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
