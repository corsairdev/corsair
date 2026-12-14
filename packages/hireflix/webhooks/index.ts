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
import type { HireflixContext, HireflixPluginOptions } from '../index';

function event<T extends string>(name: T) {
	return z.object({
		event: z.literal(name),
		data: z.object({
			id: z.string().min(1),
			position: z.object({ id: z.string().min(1) }).nullish(),
			stage: z.string().nullish(),
			completedAtISO: z.string().nullish(),
			shortlistedAtISO: z.string().nullish(),
			discardedAtISO: z.string().nullish(),
			deletedAtISO: z.string().nullish(),
		}),
	});
}
function metadata<S extends z.ZodType>(schema: S, description: string) {
	return { payload: schema, response: schema, description };
}
export const hireflixWebhookSchemas = {
	'interview.created': metadata(
		event('interview.create'),
		'Receive a verified Hireflix interview.create event.',
	),
	'interview.finished': metadata(
		event('interview.finish'),
		'Receive a verified Hireflix interview.finish event.',
	),
	'interview.statusChanged': metadata(
		event('interview.status-change'),
		'Receive a verified Hireflix interview.status-change event.',
	),
	'interview.deleted': metadata(
		event('interview.delete'),
		'Receive a verified Hireflix interview.delete event.',
	),
	'interview.scoreUpdated': metadata(
		event('interview.score-updated'),
		'Receive a verified Hireflix interview.score-updated event.',
	),
	'interview.resubmitted': metadata(
		event('interview.resubmitted'),
		'Receive a verified Hireflix interview.resubmitted event.',
	),
};
type Action = keyof typeof hireflixWebhookSchemas;

// This input is untrusted until a delivery-specific schema validates it.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

// Routing runs before payload validation, so the request may contain any JSON shape.
function actionOf(body: unknown): Action | null {
	const value = parseBody(body);
	if (!value || typeof value !== 'object' || !('event' in value)) return null;
	switch (value.event) {
		case 'interview.create':
			return 'interview.created';
		case 'interview.finish':
			return 'interview.finished';
		case 'interview.status-change':
			return 'interview.statusChanged';
		case 'interview.delete':
			return 'interview.deleted';
		case 'interview.score-updated':
			return 'interview.scoreUpdated';
		case 'interview.resubmitted':
			return 'interview.resubmitted';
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
	const signature = header(request.headers, 'x-hireflix-signature');
	if (
		!secret?.trim() ||
		!request.rawBody ||
		!signature ||
		!/^[A-Za-z0-9+/]{43}=$/.test(signature)
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(request.rawBody)
		.digest('base64');
	return timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}
export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'x-hireflix-signature') &&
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
): CorsairWebhook<HireflixContext, T, T> {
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

export const hireflixWebhooks = {
	interview: {
		created: receiver(
			'interview.created',
			hireflixWebhookSchemas['interview.created'].payload,
		),
		finished: receiver(
			'interview.finished',
			hireflixWebhookSchemas['interview.finished'].payload,
		),
		statusChanged: receiver(
			'interview.statusChanged',
			hireflixWebhookSchemas['interview.statusChanged'].payload,
		),
		deleted: receiver(
			'interview.deleted',
			hireflixWebhookSchemas['interview.deleted'].payload,
		),
		scoreUpdated: receiver(
			'interview.scoreUpdated',
			hireflixWebhookSchemas['interview.scoreUpdated'].payload,
		),
		resubmitted: receiver(
			'interview.resubmitted',
			hireflixWebhookSchemas['interview.resubmitted'].payload,
		),
	},
};
type DeliveryResult<T> = BeforeHookResult<HireflixContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<HireflixContext, T, T>,
	hooks?: {
		before?: (
			ctx: HireflixContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: HireflixContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: HireflixContext, args: WebhookRequest<T>) {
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
	hooks: HireflixPluginOptions['webhookHooks'],
): HireflixPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		interview: {
			created: guard(
				hireflixWebhooks.interview.created,
				hooks.interview?.created,
			),
			finished: guard(
				hireflixWebhooks.interview.finished,
				hooks.interview?.finished,
			),
			statusChanged: guard(
				hireflixWebhooks.interview.statusChanged,
				hooks.interview?.statusChanged,
			),
			deleted: guard(
				hireflixWebhooks.interview.deleted,
				hooks.interview?.deleted,
			),
			scoreUpdated: guard(
				hireflixWebhooks.interview.scoreUpdated,
				hooks.interview?.scoreUpdated,
			),
			resubmitted: guard(
				hireflixWebhooks.interview.resubmitted,
				hooks.interview?.resubmitted,
			),
		},
	};
}
