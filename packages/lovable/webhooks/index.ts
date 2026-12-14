import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { firstString, readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { InternalLovablePlugin, LovableContext } from '../index';

const EVENT_TYPES = [
	'message.before_submit.v1',
	'project.created.v1',
	'project.deleted.v1',
	'project.published.v1',
	'project.workspace_transferred.v1',
] as const;

const MAX_SKEW_SECONDS = 300;

/**
 * When the signature guard in front of a before hook first saw a delivery.
 * The handler checks freshness against that time, so a slow before hook does
 * not expire a delivery that was fresh when it arrived. The signature itself
 * is still checked again in the handler.
 */
const receivedAt = new WeakMap<object, number>();

export function lovableSignatureMac(
	key: Uint8Array,
	id: string,
	timestamp: string,
	rawBody: string | Uint8Array,
): Buffer {
	return createHmac('sha256', key)
		.update(`${id}.${timestamp}.`)
		.update(rawBody)
		.digest();
}

/**
 * Standard Webhooks. The signed id is the `webhook-id` header, which is the
 * delivery id. The JSON `id` is the event id and is not the same value.
 * https://docs.lovable.dev/api-reference/events-and-hooks
 */
export function verifyLovableSignature(
	request: WebhookRequest,
	secret: string,
	now = receivedAt.get(request) ?? Date.now(),
): boolean {
	const id = firstString([request.headers['webhook-id']]);
	const timestamp = firstString([request.headers['webhook-timestamp']]);
	const signatures = firstString([request.headers['webhook-signature']]);
	const encoded = secret.match(/^whsec_([A-Za-z0-9+/]+={0,2})$/)?.[1];
	if (
		!id ||
		!timestamp ||
		!/^\d{1,12}$/.test(timestamp) ||
		!signatures ||
		!encoded ||
		request.rawBody === undefined ||
		typeof request.payload !== 'object' ||
		request.payload === null
	) {
		return false;
	}
	if (Math.abs(Math.floor(now / 1000) - Number(timestamp)) > MAX_SKEW_SECONDS) {
		return false;
	}
	const key = Buffer.from(encoded, 'base64');
	if (key.length === 0) return false;
	const expected = lovableSignatureMac(key, id, timestamp, request.rawBody);
	return signatures.split(/\s+/).some((entry) => {
		const signature = entry.match(/^v1,([A-Za-z0-9+/]{43}=)$/)?.[1];
		return Boolean(
			signature && timingSafeEqual(Buffer.from(signature, 'base64'), expected),
		);
	});
}

const envelope = z.looseObject({
	type: z.string(),
	id: z.string(),
	occurred_at: z.string(),
	workspace_id: z.string(),
	project_id: z.string(),
});

function refuse(statusCode: number, error: string) {
	return { success: false as const, statusCode, error };
}

function isVerified(ctx: LovableContext, request: WebhookRequest): boolean {
	return (
		Boolean(request.hubVerified) || verifyLovableSignature(request, ctx.key)
	);
}

function defineEvent<T extends string, D extends z.ZodType>(type: T, data: D) {
	const payload = envelope.extend({ type: z.literal(type), data });
	const webhook: CorsairWebhook<
		LovableContext,
		// unknown: the request body is unverified JSON until the handler checks it.
		unknown,
		z.output<typeof payload>
	> = {
		match: (request) => readBodyRecord(request)?.type === type,
		handler: async (ctx, request) => {
			if (!isVerified(ctx, request)) {
				return refuse(401, 'Invalid Lovable signature');
			}
			const parsed = payload.safeParse(request.payload);
			if (!parsed.success) return refuse(400, 'Invalid Lovable event');
			return { success: true, data: parsed.data };
		},
	};
	return { payload, webhook };
}

const created = defineEvent(
	'project.created.v1',
	z.looseObject({ created_at: z.string() }),
);
const deleted = defineEvent(
	'project.deleted.v1',
	z.looseObject({ deleted_at: z.string() }),
);
const published = defineEvent(
	'project.published.v1',
	z.looseObject({ published_at: z.string() }),
);
const transferred = defineEvent(
	'project.workspace_transferred.v1',
	z.looseObject({
		transferred_at: z.string(),
		source_workspace_id: z.string(),
		destination_workspace_id: z.string(),
	}),
);

// ── message.before_submit.v1 ────────────────────────────────────────────────

/** Lovable waits 5 seconds for every destination together. */
export const LOVABLE_DECISION_TIMEOUT_MS = 4_000;

const MAX_REASON_LENGTH = 1024;

const attachmentSchema = z.looseObject({
	name: z.string(),
	url: z.string(),
	mime_type: z.string(),
});

const messageRequestSchema = z.looseObject({
	type: z.literal('message.before_submit.v1'),
	id: z.string(),
	occurred_at: z.string(),
	workspace_id: z.string(),
	project_id: z.string().optional(),
	data: z.looseObject({
		user_id: z.string(),
		message_id: z.string(),
		thread_id: z.string(),
		message: z.string(),
		attachments: z.array(attachmentSchema).nullable().optional(),
	}),
});

/**
 * What `decideMessage` receives: the verified request, message text and
 * attachments included. Attachment URLs are signed downloads valid for five
 * minutes, so treat them as credentials.
 */
export type LovableMessageSubmission = z.output<typeof messageRequestSchema>;

export type LovableMessageDecision = {
	decision: 'allow' | 'deny';
	/** Shown to the person when the message is denied. Up to 1024 characters. */
	reason?: string;
};

export type LovableMessageDecider = (
	submission: LovableMessageSubmission,
) => LovableMessageDecision | Promise<LovableMessageDecision>;

const decisionSchema = z
	.object({
		decision: z.enum(['allow', 'deny']),
		reason: z
			.string()
			.refine((value) => Array.from(value).length <= MAX_REASON_LENGTH, {
				message: 'reason must be at most 1024 characters',
			})
			.optional(),
	})
	.strict();

/**
 * The typed event after hooks get. It carries ids, the attachment count, and
 * the answer sent back, never the message text or the attachment URLs and
 * names (R8: customer content stays out of typed events).
 */
const messageEventSchema = z.object({
	type: z.literal('message.before_submit.v1'),
	id: z.string(),
	occurred_at: z.string(),
	workspace_id: z.string(),
	project_id: z.string().nullable(),
	data: z.object({
		user_id: z.string(),
		message_id: z.string(),
		thread_id: z.string(),
		attachment_count: z.number().int(),
		decision: z.enum(['allow', 'deny']),
	}),
});

/**
 * The 4 second budget counts from when the delivery arrived, so time spent
 * in a before hook comes out of it.
 */
async function decideWithin(
	decider: LovableMessageDecider,
	submission: LovableMessageSubmission,
	arrivedAt: number,
): Promise<LovableMessageDecision | 'timeout'> {
	const remaining = arrivedAt + LOVABLE_DECISION_TIMEOUT_MS - Date.now();
	if (remaining <= 0) return 'timeout';
	let timer: ReturnType<typeof setTimeout> | undefined;
	const timeout = new Promise<'timeout'>((resolve) => {
		timer = setTimeout(() => resolve('timeout'), remaining);
	});
	try {
		return await Promise.race([
			Promise.resolve().then(() => decider(submission)),
			timeout,
		]);
	} finally {
		clearTimeout(timer);
	}
}

/**
 * A synchronous hook: Lovable reads `allow` or `deny` from the response body
 * (`returnToSender`, which processWebhook also spreads into `response`).
 * A decider that throws, times out, or answers something else gets a 5xx, so
 * the subscription's own failure setting decides. Lovable does not retry it.
 */
function messageWebhook(
	decider: LovableMessageDecider | undefined,
): CorsairWebhook<
	LovableContext,
	// unknown: the request body is unverified JSON until the handler checks it.
	unknown,
	z.output<typeof messageEventSchema>
> {
	return {
		match: (request) =>
			readBodyRecord(request)?.type === 'message.before_submit.v1',
		handler: async (ctx, request) => {
			if (!isVerified(ctx, request)) {
				return refuse(401, 'Invalid Lovable signature');
			}
			const parsed = messageRequestSchema.safeParse(request.payload);
			if (!parsed.success) return refuse(400, 'Invalid Lovable hook request');
			const submission = parsed.data;

			let answer: LovableMessageDecision = { decision: 'allow' };
			if (decider) {
				let decided: LovableMessageDecision | 'timeout';
				try {
					decided = await decideWithin(
						decider,
						submission,
						receivedAt.get(request) ?? Date.now(),
					);
				} catch {
					return refuse(500, 'decideMessage failed');
				}
				if (decided === 'timeout') {
					return refuse(503, 'decideMessage did not answer in time');
				}
				const checked = decisionSchema.safeParse(decided);
				if (!checked.success) {
					return refuse(500, 'decideMessage returned an invalid decision');
				}
				answer = checked.data;
			}

			return {
				success: true,
				returnToSender: {
					decision: answer.decision,
					...(answer.reason !== undefined ? { reason: answer.reason } : {}),
				},
				responseHeaders: { 'Content-Type': 'application/json' },
				data: {
					type: submission.type,
					id: submission.id,
					occurred_at: submission.occurred_at,
					workspace_id: submission.workspace_id,
					project_id: submission.project_id ?? null,
					data: {
						user_id: submission.data.user_id,
						message_id: submission.data.message_id,
						thread_id: submission.data.thread_id,
						attachment_count: submission.data.attachments?.length ?? 0,
						decision: answer.decision,
					},
				},
			};
		},
	};
}

export function createLovableWebhooks(decider?: LovableMessageDecider) {
	return {
		projects: {
			created: created.webhook,
			deleted: deleted.webhook,
			published: published.webhook,
			transferred: transferred.webhook,
		},
		messages: {
			beforeSubmit: messageWebhook(decider),
		},
	};
}

export const lovableWebhooksNested = createLovableWebhooks();

export const lovableWebhookSchemas = {
	'projects.created': {
		description: 'A project was created in the workspace.',
		payload: created.payload,
	},
	'projects.deleted': {
		description: 'A project was deleted.',
		payload: deleted.payload,
	},
	'projects.published': {
		description: 'A project deployment finished and the app is published.',
		payload: published.payload,
	},
	'projects.transferred': {
		description: 'A project moved from one workspace to another.',
		payload: transferred.payload,
	},
	'messages.beforeSubmit': {
		description:
			'Synchronous hook before a chat message reaches the agent. Answers allow or deny from decideMessage (allow when unset). The event carries ids and the decision, not the message text.',
		payload: messageEventSchema,
	},
};

export function matchLovableWebhook(request: RawWebhookRequest): boolean {
	const type = readBodyRecord(request)?.type;
	return (
		Boolean(firstString([request.headers['webhook-signature']])) &&
		typeof type === 'string' &&
		EVENT_TYPES.some((event) => event === type)
	);
}

type Hooks = InternalLovablePlugin['webhookHooks'];
type Before = (
	ctx: LovableContext,
	request: WebhookRequest,
) =>
	| BeforeHookResult<LovableContext, WebhookRequest>
	| Promise<BeforeHookResult<LovableContext, WebhookRequest>>;

function guardHook<T extends { before?: Before }>(hook: T | undefined) {
	const before = hook?.before;
	if (!before) return hook;
	return {
		...hook,
		async before(ctx: LovableContext, request: WebhookRequest) {
			const arrived = receivedAt.get(request) ?? Date.now();
			receivedAt.set(request, arrived);
			if (!isVerified(ctx, request)) {
				return { ctx, args: request, continue: true as const };
			}
			const result = await before(ctx, request);
			// A hook may hand core a copy of the request; keep its arrival time.
			if (result.args && typeof result.args === 'object') {
				receivedAt.set(result.args, arrived);
			}
			return result;
		},
	};
}

export function protectLovableWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return {
		...hooks,
		...(hooks.projects
			? {
					projects: {
						created: guardHook(hooks.projects.created),
						deleted: guardHook(hooks.projects.deleted),
						published: guardHook(hooks.projects.published),
						transferred: guardHook(hooks.projects.transferred),
					},
				}
			: {}),
		...(hooks.messages
			? { messages: { beforeSubmit: guardHook(hooks.messages.beforeSubmit) } }
			: {}),
	};
}
