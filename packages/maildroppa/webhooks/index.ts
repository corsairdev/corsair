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
import type { MaildroppaContext, MaildroppaPluginOptions } from '../index';

const identifier = z.string().min(1);
function event<T extends string>(name: T) {
	return z.object({
		type: z.literal(name),
		id: identifier,
		schema_version: z.literal('1'),
		created_at: identifier,
		livemode: z.boolean(),
		data: z.object({
			subscriber: z
				.object({ id: identifier, status: z.string().nullish() })
				.nullish(),
			tag: z.object({ id: identifier }).nullish(),
			form: z.object({ id: identifier }).nullish(),
		}),
	});
}
function metadata<S extends z.ZodType>(schema: S, description: string) {
	return { payload: schema, response: schema, description };
}
export const maildroppaWebhookSchemas = {
	'subscriber.created': metadata(
		event('subscriber.created'),
		'Receive the signed subscriber.created event.',
	),
	'subscriber.updated': metadata(
		event('subscriber.updated'),
		'Receive the signed subscriber.updated event.',
	),
	'subscriber.unsubscribed': metadata(
		event('subscriber.unsubscribed'),
		'Receive the signed subscriber.unsubscribed event.',
	),
	'subscriber.tagAdded': metadata(
		event('subscriber.tag_added'),
		'Receive the signed subscriber.tag_added event.',
	),
	'subscriber.tagRemoved': metadata(
		event('subscriber.tag_removed'),
		'Receive the signed subscriber.tag_removed event.',
	),
	'form.submitted': metadata(
		event('form.submitted'),
		'Receive the signed form.submitted event.',
	),
	'webhook.test': metadata(
		event('webhook.test'),
		'Receive the signed webhook.test event.',
	),
};
type Action = keyof typeof maildroppaWebhookSchemas;

// The SDK accepts raw strings and parsed bodies. Neither input nor parsed JSON
// has a trusted shape until the selected event schema validates it.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

// Routing precedes schema selection, so even a primitive or malformed body can arrive.
function actionOf(body: unknown): Action | null {
	const payload = parseBody(body);
	if (!payload || typeof payload !== 'object') return null;
	if (!('type' in payload)) return null;
	switch (payload.type) {
		case 'subscriber.created':
			return 'subscriber.created';
		case 'subscriber.updated':
			return 'subscriber.updated';
		case 'subscriber.unsubscribed':
			return 'subscriber.unsubscribed';
		case 'subscriber.tag_added':
			return 'subscriber.tagAdded';
		case 'subscriber.tag_removed':
			return 'subscriber.tagRemoved';
		case 'form.submitted':
			return 'form.submitted';
		case 'webhook.test':
			return 'webhook.test';
		default:
			return null;
	}
}
function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (entries.length !== 1) return;
	const value = entries[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	const signature = header(request.headers, 'x-maildroppa-signature');
	if (!secret?.trim() || !request.rawBody || !signature) return false;
	const timestamp = header(request.headers, 'x-maildroppa-timestamp');
	if (
		!timestamp ||
		!/^\d{10}$/.test(timestamp) ||
		Math.abs(Date.now() / 1000 - Number(timestamp)) > 300
	)
		return false;
	const expected =
		'v1=' +
		createHmac('sha256', secret)
			.update(timestamp + '.' + request.rawBody)
			.digest('hex');
	return [signature].some(
		(value) =>
			/^v1=[0-9a-f]{64}$/.test(value) &&
			timingSafeEqual(Buffer.from(expected), Buffer.from(value)),
	);
}
export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'x-maildroppa-signature') &&
		actionOf(request.body) !== null
	);
}
export const webhookContract = {
	verify,
	eventName(request) {
		return actionOf(request.rawBody);
	},
} as const satisfies PluginWebhookContract;

// A one-use handoff between the guard and this receiver. Only a fresh,
// internal request can carry verification across an asynchronous caller hook.
const verified = new WeakSet<WebhookRequest>();

function receiver<T>(
	action: Action,
	schema: z.ZodType<T>,
): CorsairWebhook<MaildroppaContext, T, T> {
	return {
		// Hub can identify the plugin and remove the provider signature before routing.
		match: (request) => actionOf(request.body) === action,
		handler: async (ctx, request): Promise<WebhookResponse<T>> => {
			const fromHook = verified.delete(request);
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			// A parsed payload may differ from the signed bytes. Prefer those bytes.
			const body =
				fromHook || request.rawBody === undefined
					? request.payload
					: parseBody(request.rawBody);
			const parsed = schema.safeParse(body);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			return { success: true, data: parsed.data };
		},
	};
}

export const maildroppaWebhooks = {
	subscriber: {
		created: receiver(
			'subscriber.created',
			maildroppaWebhookSchemas['subscriber.created'].payload,
		),
		updated: receiver(
			'subscriber.updated',
			maildroppaWebhookSchemas['subscriber.updated'].payload,
		),
		unsubscribed: receiver(
			'subscriber.unsubscribed',
			maildroppaWebhookSchemas['subscriber.unsubscribed'].payload,
		),
		tagAdded: receiver(
			'subscriber.tagAdded',
			maildroppaWebhookSchemas['subscriber.tagAdded'].payload,
		),
		tagRemoved: receiver(
			'subscriber.tagRemoved',
			maildroppaWebhookSchemas['subscriber.tagRemoved'].payload,
		),
	},
	form: {
		submitted: receiver(
			'form.submitted',
			maildroppaWebhookSchemas['form.submitted'].payload,
		),
	},
	webhook: {
		test: receiver(
			'webhook.test',
			maildroppaWebhookSchemas['webhook.test'].payload,
		),
	},
};
type DeliveryResult<T> = BeforeHookResult<MaildroppaContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<MaildroppaContext, T, T>,
	hooks?: {
		before?: (
			ctx: MaildroppaContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: MaildroppaContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: MaildroppaContext, args: WebhookRequest<T>) {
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
	hooks: MaildroppaPluginOptions['webhookHooks'],
): MaildroppaPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		subscriber: {
			created: guard(
				maildroppaWebhooks.subscriber.created,
				hooks.subscriber?.created,
			),
			updated: guard(
				maildroppaWebhooks.subscriber.updated,
				hooks.subscriber?.updated,
			),
			unsubscribed: guard(
				maildroppaWebhooks.subscriber.unsubscribed,
				hooks.subscriber?.unsubscribed,
			),
			tagAdded: guard(
				maildroppaWebhooks.subscriber.tagAdded,
				hooks.subscriber?.tagAdded,
			),
			tagRemoved: guard(
				maildroppaWebhooks.subscriber.tagRemoved,
				hooks.subscriber?.tagRemoved,
			),
		},
		form: {
			submitted: guard(
				maildroppaWebhooks.form.submitted,
				hooks.form?.submitted,
			),
		},
		webhook: {
			test: guard(maildroppaWebhooks.webhook.test, hooks.webhook?.test),
		},
	};
}
