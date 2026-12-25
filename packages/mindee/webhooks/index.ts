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
import type { MindeeContext } from '../index';

/** The name the plugin gives each event, by the name Mindee sends. */
const events = {
	processed: 'documents.processed',
	failed: 'documents.failed',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'documents.processed':
		'Mindee has finished a file. Carries the result, in the form the results operations give it. For an identity check it carries only the ids, so read that one with results.getIdentity, and do not let the model delete results once fetched.',
	'documents.failed': 'Mindee could not process a file, with the reason.',
};

// Only the ids are required: one odd field must not lose the event.
const words = z.string().nullish().catch(undefined);
const named = z.object({ name: words, alias: words });
const processed = z.looseObject({
	inference: z.looseObject({
		id: z.string().min(1),
		job: z.looseObject({ id: words }).nullish().catch(undefined),
		model: z.looseObject({ id: z.string().min(1) }),
		file: named.nullish().catch(undefined),
		files: z.array(named).nullish().catch(undefined),
		// Which fields a result has depends on the model.
		result: z.record(z.string(), z.unknown()),
	}),
});
const failed = z.looseObject({
	inference_id: z.string().min(1),
	model_id: z.string().min(1),
	file_name: words,
	file_alias: words,
	error: z
		.object({ code: words, title: words, detail: words })
		.nullish()
		.catch(undefined),
});
const incoming = z.union([processed, failed]);
const normalized = z.object({
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The same when Mindee sends a result again. */
	inferenceId: z.string(),
	jobId: words,
	modelId: z.string(),
	/** Empty for an identity check. */
	files: z.array(named),
	/** Not given for an identity check. Which fields a result has depends on the model. */
	result: z.record(z.string(), z.unknown()).optional(),
	error: z.object({ code: words, title: words, detail: words }).nullish(),
});

/** Mindee sends no event name, but only a failure has its ids at the top. */
function read(body: z.output<typeof incoming>): Payload {
	const done = processed.safeParse(body).data?.inference;
	if (done) {
		// What an identity check says about a person stays with Mindee until it is asked for.
		const personal = 'checks' in done.result || 'is_accepted' in done.result;
		return {
			event: 'processed',
			inferenceId: done.id,
			jobId: done.job?.id,
			modelId: done.model.id,
			// The name of a file can be the name of the person.
			files: personal ? [] : (done.files ?? (done.file ? [done.file] : [])),
			...(personal ? {} : { result: done.result }),
		};
	}
	const { inference_id, model_id, file_name, file_alias, error } =
		failed.parse(body);
	return {
		event: 'failed',
		inferenceId: inference_id,
		modelId: model_id,
		files: [{ name: file_name, alias: file_alias }],
		error,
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
	/^[a-f0-9]{64}$/i.test(header(headers, 'x-signature') ?? '');

// The body as hex HMAC-SHA256, as isValidHmacSignature in https://github.com/mindee/mindee-api-nodejs checks it.
function verify({ headers, rawBody }: Delivery, secret: string) {
	if (!rawBody || !secret?.trim() || !marked(headers)) return false;
	return timingSafeEqual(
		Buffer.from(header(headers, 'x-signature') ?? '', 'hex'),
		createHmac('sha256', secret).update(rawBody).digest(),
	);
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<MindeeContext, Incoming, Payload> {
	return {
		match: (request) => match(request) && parse(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Mindee signature',
				};
			const data =
				changed.get(request) ?? parse(request.rawBody ?? request.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Mindee event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	documents: { processed: receive('processed'), failed: receive('failed') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Mindee sends.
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

type Result = BeforeHookResult<MindeeContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: MindeeContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: MindeeContext,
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
			async before(ctx: MindeeContext, request: WebhookRequest<Incoming>) {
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
