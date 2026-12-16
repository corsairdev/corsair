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
import type { GrowthBookContext, GrowthBookPluginOptions } from '../index';

// JSON event webhooks, not the legacy SDK cache payload.
function event<T extends string, K extends 'feature' | 'experiment'>(
	name: T,
	kind: K,
) {
	return z.object({
		event: z.literal(name),
		object: z.literal(kind),
		api_version: z.string().min(1),
		created: z.number().nonnegative(),
		data: z.object({ object: z.object({ id: z.string().min(1) }) }),
	});
}

function metadata<S extends z.ZodType>(schema: S, description: string) {
	return { payload: schema, response: schema, description };
}
export const growthbookWebhookSchemas = {
	'feature.created': metadata(
		event('feature.created', 'feature'),
		'A feature flag was created.',
	),
	'feature.updated': metadata(
		event('feature.updated', 'feature'),
		'A feature flag was updated.',
	),
	'feature.deleted': metadata(
		event('feature.deleted', 'feature'),
		'A feature flag was deleted.',
	),
	'experiment.created': metadata(
		event('experiment.created', 'experiment'),
		'An experiment was created.',
	),
	'experiment.updated': metadata(
		event('experiment.updated', 'experiment'),
		'An experiment was updated.',
	),
	'experiment.deleted': metadata(
		event('experiment.deleted', 'experiment'),
		'An experiment was deleted.',
	),
};
type Action = keyof typeof growthbookWebhookSchemas;

// This input is untrusted until a delivery-specific schema validates it.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function actionOf(body: unknown): Action | null {
	const event = parseBody(body);
	if (!event || typeof event !== 'object' || !('event' in event)) return null;
	switch (event.event) {
		case 'feature.created':
			return 'feature.created';
		case 'feature.updated':
			return 'feature.updated';
		case 'feature.deleted':
			return 'feature.deleted';
		case 'experiment.created':
			return 'experiment.created';
		case 'experiment.updated':
			return 'experiment.updated';
		case 'experiment.deleted':
			return 'experiment.deleted';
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
	const signature = header(request.headers, 'x-growthbook-signature');
	if (
		!secret?.trim() ||
		!request.rawBody ||
		!signature ||
		!/^[a-fA-F0-9]{64}$/.test(signature)
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'x-growthbook-signature') &&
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
): CorsairWebhook<GrowthBookContext, T, T> {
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

export const growthbookWebhooks = {
	feature: {
		created: receiver(
			'feature.created',
			growthbookWebhookSchemas['feature.created'].payload,
		),
		updated: receiver(
			'feature.updated',
			growthbookWebhookSchemas['feature.updated'].payload,
		),
		deleted: receiver(
			'feature.deleted',
			growthbookWebhookSchemas['feature.deleted'].payload,
		),
	},
	experiment: {
		created: receiver(
			'experiment.created',
			growthbookWebhookSchemas['experiment.created'].payload,
		),
		updated: receiver(
			'experiment.updated',
			growthbookWebhookSchemas['experiment.updated'].payload,
		),
		deleted: receiver(
			'experiment.deleted',
			growthbookWebhookSchemas['experiment.deleted'].payload,
		),
	},
};

type DeliveryResult<T> = BeforeHookResult<GrowthBookContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<GrowthBookContext, T, T>,
	hooks?: {
		before?: (
			ctx: GrowthBookContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: GrowthBookContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: GrowthBookContext, args: WebhookRequest<T>) {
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
	hooks: GrowthBookPluginOptions['webhookHooks'],
): GrowthBookPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		feature: {
			created: guard(
				growthbookWebhooks.feature.created,
				hooks.feature?.created,
			),
			updated: guard(
				growthbookWebhooks.feature.updated,
				hooks.feature?.updated,
			),
			deleted: guard(
				growthbookWebhooks.feature.deleted,
				hooks.feature?.deleted,
			),
		},
		experiment: {
			created: guard(
				growthbookWebhooks.experiment.created,
				hooks.experiment?.created,
			),
			updated: guard(
				growthbookWebhooks.experiment.updated,
				hooks.experiment?.updated,
			),
			deleted: guard(
				growthbookWebhooks.experiment.deleted,
				hooks.experiment?.deleted,
			),
		},
	};
}
