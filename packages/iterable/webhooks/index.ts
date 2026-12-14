import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { IterableContext, IterablePluginOptions } from '../index';

// https://support.iterable.com/hc/en-us/articles/208013936-System-Webhooks
// Do not forward recipient IDs, links, subjects, locations or transactionalData.
const id = z.int().nonnegative();
const dataFields = z.object({
	createdAt: z.union([
		z
			.string()
			.regex(
				/^\d{4}-\d\d-\d\d[ T]\d\d:\d\d:\d\d(?:\.\d+)? ?(?:Z|[+-]\d\d:?\d\d)$/,
			),
		z.int().nonnegative(),
	]),
	campaignId: id.nullish(),
	templateId: id.nullish(),
	workflowId: id.nullish(),
	emailListIds: z.array(id).nullish(),
	userListIds: z.array(id).nullish(),
	userIdListIds: z.array(id).nullish(),
});

function message<const T extends string>(name: T) {
	return z.object({ eventName: z.literal(name), dataFields });
}
const emailSent = message('emailSend');
const emailSkipped = message('emailSendSkip');
const emailOpened = message('emailOpen');
const emailClicked = message('emailClick');
const emailBounced = message('emailBounce');
const emailComplaint = message('emailComplaint');
const subscriptionSubscribed = message('emailSubscribe');
// Iterable documents both capitalizations for universal unsubscribe events.
const subscriptionUnsubscribed = z.object({
	eventName: z.enum(['emailUnSubscribe', 'emailUnsubscribe']),
	dataFields,
});

// The network body stays untrusted until a matching event schema parses it.
function parseBody(body: RawWebhookRequest['body']): RawWebhookRequest['body'] {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function credential(headers: RawWebhookRequest['headers']) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === 'authorization',
	);
	if (entries.length !== 1) return;
	const value = entries[0]?.[1];
	if (Array.isArray(value)) return value.length === 1 ? value[0] : undefined;
	return value;
}

function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
): boolean {
	if (!secret?.trim() || !request.rawBody) return false;
	const value = credential(request.headers);
	if (!value || !/^Bearer [^\s,]+$/.test(value)) return false;
	// Compare fixed-size digests so differences in token length do not shortcut the check.
	const digest = (token: string) => createHash('sha256').update(token).digest();
	return timingSafeEqual(digest(value.slice(7)), digest(secret));
}

// A one-use handoff between the guard and this receiver. Only a fresh,
// internal request can carry verification across an asynchronous caller hook.
const verified = new WeakSet<WebhookRequest>();

function receiver<T>(
	schema: z.ZodType<T>,
): CorsairWebhook<IterableContext, T, T> {
	return {
		// A trusted Hub delivery can omit the provider header. Untrusted deliveries
		// must authenticate before their event data is returned.
		match: (request) => schema.safeParse(parseBody(request.body)).success,
		handler: async (ctx, request) => {
			const fromHook = verified.delete(request);
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook credential',
				};
			const payload =
				fromHook || request.rawBody === undefined
					? request.payload
					: parseBody(request.rawBody);
			const result = schema.safeParse(payload);
			if (!result.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			return { success: true, data: result.data };
		},
	};
}
export const iterableWebhooks = {
	email: {
		sent: receiver(emailSent),
		skipped: receiver(emailSkipped),
		opened: receiver(emailOpened),
		clicked: receiver(emailClicked),
		bounced: receiver(emailBounced),
		complaint: receiver(emailComplaint),
	},
	subscription: {
		subscribed: receiver(subscriptionSubscribed),
		unsubscribed: receiver(subscriptionUnsubscribed),
	},
};

function metadata<T extends z.ZodType>(payload: T, description: string) {
	return { description, payload, response: payload };
}
export const iterableWebhookSchemas = {
	'email.sent': metadata(
		emailSent,
		'Iterable sent a blast or triggered email.',
	),
	'email.skipped': metadata(
		emailSkipped,
		'Iterable skipped an attempted send.',
	),
	'email.opened': metadata(emailOpened, 'A campaign email was opened.'),
	'email.clicked': metadata(emailClicked, 'A campaign link was clicked.'),
	'email.bounced': metadata(emailBounced, 'A campaign email bounced.'),
	'email.complaint': metadata(
		emailComplaint,
		'A recipient reported a campaign message.',
	),
	'subscription.subscribed': metadata(
		subscriptionSubscribed,
		'A subscription was added on a channel or list.',
	),
	'subscription.unsubscribed': metadata(
		subscriptionUnsubscribed,
		'A subscription was removed from a channel or list.',
	),
};

function eventName(body: RawWebhookRequest['body']) {
	const payload = parseBody(body);
	for (const [name, event] of Object.entries(iterableWebhookSchemas)) {
		if (event.payload.safeParse(payload).success) return name;
	}
	return null;
}
export function matchWebhook(request: RawWebhookRequest): boolean {
	const value = credential(request.headers);
	return !!value?.startsWith('Bearer ') && eventName(request.body) !== null;
}

export const webhookContract = {
	verify,
	eventName: (request) => eventName(request.rawBody),
} as const satisfies PluginWebhookContract;

type DeliveryResult<T> = BeforeHookResult<IterableContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<IterableContext, T, T>,
	hooks?: {
		before?: (
			ctx: IterableContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: IterableContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: IterableContext, args: WebhookRequest<T>) {
			// Core invokes before first. These receivers only authenticate and parse.
			// On failure, let the normal handler return its original 401 or 400.
			const result = await receiver.handler(ctx, args);
			if (!result.success || result.data === undefined) return { ctx, args };
			const signingKey = ctx.key;
			const next = await before(
				{ ...ctx },
				{
					...args,
					headers: structuredClone(args.headers),
					payload: result.data,
				},
			);
			if (next.continue === false) return next;
			// Hooks can change the payload. Keep the original signed bytes, headers and Hub provenance.
			const request = { ...args, payload: next.args.payload };
			// Hub authentication does not depend on the provider signing key.
			if (args.hubVerified === true || next.ctx.key === signingKey)
				verified.add(request);
			return { ...next, args: request };
		},
	};
}

export function authenticatedHooks(
	hooks: IterablePluginOptions['webhookHooks'],
): IterablePluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		email: {
			sent: guard(iterableWebhooks.email.sent, hooks.email?.sent),
			skipped: guard(iterableWebhooks.email.skipped, hooks.email?.skipped),
			opened: guard(iterableWebhooks.email.opened, hooks.email?.opened),
			clicked: guard(iterableWebhooks.email.clicked, hooks.email?.clicked),
			bounced: guard(iterableWebhooks.email.bounced, hooks.email?.bounced),
			complaint: guard(
				iterableWebhooks.email.complaint,
				hooks.email?.complaint,
			),
		},
		subscription: {
			subscribed: guard(
				iterableWebhooks.subscription.subscribed,
				hooks.subscription?.subscribed,
			),
			unsubscribed: guard(
				iterableWebhooks.subscription.unsubscribed,
				hooks.subscription?.unsubscribed,
			),
		},
	};
}
