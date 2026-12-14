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
import type { FrigadeContext, FrigadePluginOptions } from '../index';

function metadata<S extends z.ZodType>(schema: S, description: string) {
	return { payload: schema, response: schema, description };
}
// This input is untrusted until a delivery-specific schema validates it.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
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

const response = z.object({
	id: z.string().min(1),
	flowId: z.string().min(1),
	flowSlug: z.string().min(1),
	actionType: z.string(),
	createdAt: z.iso.datetime({ offset: true }),
	stepId: z.string().nullish(),
	blocked: z.boolean().optional(),
	hidden: z.boolean().optional(),
});
function event<T extends string, A extends string>(type: T, action: A) {
	return z.object({
		type: z.literal(type),
		data: response.extend({ actionType: z.literal(action) }),
	});
}

export const frigadeWebhookSchemas = {
	'flowResponse.startedFlow': metadata(
		event('flowResponse.startedFlow', 'STARTED_FLOW'),
		'A user started a flow.',
	),
	'flowResponse.completedFlow': metadata(
		event('flowResponse.completedFlow', 'COMPLETED_FLOW'),
		'A user completed a flow.',
	),
	'flowResponse.skippedFlow': metadata(
		event('flowResponse.skippedFlow', 'SKIPPED_FLOW'),
		'A user skipped a flow.',
	),
	'flowResponse.startedStep': metadata(
		event('flowResponse.startedStep', 'STARTED_STEP'),
		'A user started a step.',
	),
	'flowResponse.completedStep': metadata(
		event('flowResponse.completedStep', 'COMPLETED_STEP'),
		'A user completed a step.',
	),
};
type Action = keyof typeof frigadeWebhookSchemas;

// Both raw and pre-parsed deliveries arrive here. Narrow the untrusted
// body with a schema before selecting a route.
function actionOf(body: unknown): Action | null {
	const result = z
		.object({ type: z.string(), data: z.object({ actionType: z.string() }) })
		.safeParse(parseBody(body));
	if (!result.success) return null;
	// The envelope is unsigned. Route exclusively by the signed action and
	// require the envelope to agree before returning its type.
	const { type, data } = result.data;
	switch (data.actionType) {
		case 'STARTED_FLOW':
			return type === 'flowResponse.startedFlow' ? type : null;
		case 'COMPLETED_FLOW':
			return type === 'flowResponse.completedFlow' ? type : null;
		case 'SKIPPED_FLOW':
			return type === 'flowResponse.skippedFlow' ? type : null;
		case 'STARTED_STEP':
			return type === 'flowResponse.startedStep' ? type : null;
		case 'COMPLETED_STEP':
			return type === 'flowResponse.completedStep' ? type : null;

		default:
			return null;
	}
}
function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	const sig = header(request.headers, 'x-webhook-signature');
	if (!secret?.trim() || !sig || !/^[A-Za-z0-9+/]{43}=$/.test(sig))
		return false;
	const raw = parseBody(request.rawBody);
	const action = actionOf(raw);
	if (!action || !raw || typeof raw !== 'object' || !('data' in raw))
		return false;
	const result = frigadeWebhookSchemas[action].payload.safeParse(raw);
	if (
		!result.success ||
		Math.abs(Date.now() - Date.parse(result.data.data.createdAt)) > 300000
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(JSON.stringify(raw.data))
		.digest('base64');
	return timingSafeEqual(Buffer.from(expected), Buffer.from(sig));
}
export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'x-webhook-signature') &&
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
): CorsairWebhook<FrigadeContext, T, T> {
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

export const frigadeWebhooks = {
	flowResponse: {
		startedFlow: receiver(
			'flowResponse.startedFlow',
			frigadeWebhookSchemas['flowResponse.startedFlow'].payload,
		),
		completedFlow: receiver(
			'flowResponse.completedFlow',
			frigadeWebhookSchemas['flowResponse.completedFlow'].payload,
		),
		skippedFlow: receiver(
			'flowResponse.skippedFlow',
			frigadeWebhookSchemas['flowResponse.skippedFlow'].payload,
		),
		startedStep: receiver(
			'flowResponse.startedStep',
			frigadeWebhookSchemas['flowResponse.startedStep'].payload,
		),
		completedStep: receiver(
			'flowResponse.completedStep',
			frigadeWebhookSchemas['flowResponse.completedStep'].payload,
		),
	},
};
type DeliveryResult<T> = BeforeHookResult<FrigadeContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<FrigadeContext, T, T>,
	hooks?: {
		before?: (
			ctx: FrigadeContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: FrigadeContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: FrigadeContext, args: WebhookRequest<T>) {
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
	hooks: FrigadePluginOptions['webhookHooks'],
): FrigadePluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		flowResponse: {
			startedFlow: guard(
				frigadeWebhooks.flowResponse.startedFlow,
				hooks.flowResponse?.startedFlow,
			),
			completedFlow: guard(
				frigadeWebhooks.flowResponse.completedFlow,
				hooks.flowResponse?.completedFlow,
			),
			skippedFlow: guard(
				frigadeWebhooks.flowResponse.skippedFlow,
				hooks.flowResponse?.skippedFlow,
			),
			startedStep: guard(
				frigadeWebhooks.flowResponse.startedStep,
				hooks.flowResponse?.startedStep,
			),
			completedStep: guard(
				frigadeWebhooks.flowResponse.completedStep,
				hooks.flowResponse?.completedStep,
			),
		},
	};
}
