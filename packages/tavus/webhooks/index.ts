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
import type { TavusContext } from '../index';
import { subscribe, unsubscribe } from '../subscribe';

/** The name the plugin gives each event, by the name Tavus sends. */
const events = {
	'system.pal_joined': 'conversation.started',
	'system.shutdown': 'conversation.ended',
	'application.transcription_ready': 'conversation.transcribed',
	'application.perception_analysis': 'conversation.analyzed',
	'application.post_call_action_executed': 'tool.finished',
	'application.recording_ready': 'recording.ready',
	'application.recording_copy_failed': 'recording.failed',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'conversation.started': 'A PAL is in its conversation and ready.',
	'conversation.ended': 'A conversation ended, with the reason.',
	'conversation.transcribed':
		'What was said is ready. conversations.get with verbose gives it.',
	'conversation.analyzed':
		'What the PAL saw is summed up. conversations.get with verbose gives it.',
	'tool.finished':
		'A tool that runs after a conversation has run, with its state.',
	'recording.ready': 'The recording of a conversation is in your storage.',
	'recording.failed':
		'The recording of a conversation could not be put into your storage.',
};

// Only the event and the conversation are required: one odd field must not lose the event.
const words = z.string().nullish().catch(undefined);
/** A code, never a text somebody wrote. */
const code = z.string().max(120).nullish().catch(undefined);
const incoming = z.looseObject({
	event_type: z.enum(Object.keys(events) as [Event, ...Event[]]),
	conversation_id: z.string().min(1),
	timestamp: words,
	properties: z
		.looseObject({
			face_id: words,
			shutdown_reason: code,
			tool_id: words,
			status: code,
			error_code: code,
		})
		.nullish()
		.catch(undefined),
});
// Transcripts, analyses, storage paths and what tools sent stay out.
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	conversationId: z.string(),
	/** When it happened. With event and conversationId it tells repeats apart. */
	timestamp: words,
	faceId: words,
	/** Why a conversation ended, such as participant_left_timeout. */
	shutdownReason: words,
	/** The tool that ran, and success or an error. */
	toolId: words,
	status: words,
	/** Why a recording failed, such as DESTINATION_AUTH_FAILED. */
	errorCode: words,
});

const read = (body: z.output<typeof incoming>): Payload => ({
	event: body.event_type,
	conversationId: body.conversation_id,
	timestamp: body.timestamp,
	faceId: body.properties?.face_id,
	shutdownReason: body.properties?.shutdown_reason,
	toolId: body.properties?.tool_id,
	status: body.properties?.status,
	errorCode: body.properties?.error_code,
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
	Boolean(header(headers, 'x-tavus-signature'));

/** X-Tavus-Signature is the lowercase hex HMAC-SHA256 of the raw body. Tavus signs only if the PAL has a secret. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const sent = header(headers, 'x-tavus-signature');
	if (!secret || !rawBody || !sent || !/^[0-9a-f]{64}$/.test(sent))
		return false;
	const expected = createHmac('sha256', secret).update(rawBody).digest();
	return timingSafeEqual(Buffer.from(sent, 'hex'), expected);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<TavusContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Tavus signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Tavus event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	conversation: {
		started: receive('system.pal_joined'),
		ended: receive('system.shutdown'),
		transcribed: receive('application.transcription_ready'),
		analyzed: receive('application.perception_analysis'),
	},
	tool: { finished: receive('application.post_call_action_executed') },
	recording: {
		ready: receive('application.recording_ready'),
		failed: receive('application.recording_copy_failed'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Tavus sends.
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

type Result = BeforeHookResult<TavusContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: TavusContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: TavusContext,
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
			async before(ctx: TavusContext, request: WebhookRequest<Incoming>) {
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
