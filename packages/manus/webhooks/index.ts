import { createHash, createVerify } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { ManusContext } from '../index';
import { subscribe, unsubscribe } from './subscribe';

/** The name the plugin gives each event, by the name Manus sends. */
const events = {
	task_created: 'task.created',
	task_stopped: 'task.stopped',
	task_deleted: 'task.deleted',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'task.created': 'A task was created through the API.',
	'task.stopped':
		'A task finished (stopReason finish) or needs an answer or approval (stopReason ask). Carries the message, files and question of the agent.',
	'task.deleted': 'A task that was created through the API was deleted.',
};

// Only the event name and task id are required: one odd field must not lose the event.
const words = z.string().nullish().catch(undefined);
const incoming = z.looseObject({
	event_id: z.string(),
	event_type: z.enum(Object.keys(events) as [Event, ...Event[]]),
	task_detail: z.looseObject({
		task_id: z.string().min(1),
		task_title: words,
		task_url: words,
		message: words,
		stop_reason: words,
		attachments: z
			.array(
				z.looseObject({
					file_name: words,
					url: words,
					size_bytes: z.number().nullish().catch(undefined),
				}),
			)
			.nullish()
			.catch(undefined),
		question_expectation: z
			.looseObject({
				options: z.array(z.string()).nullish(),
				selection_mode: words,
			})
			.nullish()
			.catch(undefined),
		structured_output: z
			.looseObject({
				success: z.boolean().nullish(),
				// The caller of tasks.create chose this shape.
				value: z.json().optional(),
				error: words,
			})
			.nullish()
			.catch(undefined),
	}),
});
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The same for every stop of one task. */
	eventId: z.string(),
	taskId: z.string(),
	title: words,
	url: words,
	message: words,
	stopReason: words,
	attachments: z
		.array(z.object({ name: words, url: words, bytes: z.number().nullish() }))
		.optional(),
	question: z
		.object({ options: z.array(z.string()), selectionMode: words })
		.optional(),
	structuredOutput: z
		.object({
			success: z.boolean().nullish(),
			value: z.json().optional(),
			error: words,
		})
		.optional(),
});

function read({
	event_id,
	event_type,
	task_detail: task,
}: z.output<typeof incoming>): Payload {
	const { question_expectation: question, structured_output: result } = task;
	return {
		event: event_type,
		eventId: event_id,
		taskId: task.task_id,
		title: task.task_title,
		url: task.task_url,
		...(event_type === 'task_stopped' && {
			message: task.message,
			stopReason: task.stop_reason,
			attachments: (task.attachments ?? []).map((file) => ({
				name: file.file_name,
				url: file.url,
				bytes: file.size_bytes,
			})),
			...(question && {
				question: {
					options: question.options ?? [],
					selectionMode: question.selection_mode,
				},
			}),
			...(result && {
				structuredOutput: {
					success: result.success,
					value: result.value,
					error: result.error,
				},
			}),
		}),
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
	Boolean(
		header(headers, 'x-webhook-signature') &&
			header(headers, 'x-webhook-timestamp'),
	);

/** Manus signs the time, the address it posts to and the body. `secret` is its public key. */
function verify({ headers, rawBody }: Delivery, secret: string, url?: string) {
	const signature = header(headers, 'x-webhook-signature') ?? '';
	const timestamp = header(headers, 'x-webhook-timestamp') ?? '';
	if (
		!rawBody ||
		!url ||
		!/^[A-Za-z0-9+/]{300,}={0,2}$/.test(signature) ||
		!/^\d{1,12}$/.test(timestamp) ||
		Math.abs(Date.now() / 1000 - Number(timestamp)) > 300
	)
		return false;
	const digest = createHash('sha256').update(rawBody).digest('hex');
	try {
		return createVerify('RSA-SHA256')
			.update(`${timestamp}.${url}.${digest}`)
			.verify(publicKey(secret), signature, 'base64');
	} catch {
		// Not a public key.
		return false;
	}
}

/** An environment file often holds the line breaks of a key as text. */
const publicKey = (secret: string) => secret.replaceAll('\\n', '\n').trim();

/** The address given to Manus. Request headers could lie about it, so they are not read. */
function receiverUrl({ options, tenantId }: ManusContext) {
	const { webhookUrl } = options;
	return typeof webhookUrl === 'function'
		? webhookUrl(tenantId ?? 'default')
		: webhookUrl;
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<ManusContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!(await verify(request, ctx.key, receiverUrl(ctx)))
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Manus signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Manus event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	task: {
		created: receive('task_created'),
		stopped: receive('task_stopped'),
		deleted: receive('task_deleted'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Manus sends.
			payload: normalized.extend({ event: z.literal(event as Event) }),
			response: normalized,
			description: descriptions[path],
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify: (request, secret) => verify(request, secret, request.url),
	subscribe,
	unsubscribe,
	eventName(request) {
		const data = parse(request.rawBody);
		return data ? events[data.event] : null;
	},
};

type Result = BeforeHookResult<ManusContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: ManusContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: ManusContext,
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
			async before(ctx: ManusContext, request: WebhookRequest<Incoming>) {
				const payload =
					request.hubVerified === true ||
					(await verify(request, ctx.key, receiverUrl(ctx)))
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
