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
import type { MittiContext, MittiPluginOptions } from '../index';

// https://developer.mitti.com/reference/webhooks
// Each event can include both its specific trigger and parent categories.
function resourceEvent(trigger: string, resourceType: 'INSPECTION' | 'ACTION') {
	return z.object({
		webhook_id: z.string().min(1),
		version: z.string().optional(),
		event: z.object({
			date_triggered: z.iso.datetime({ offset: true }),
			event_types: z
				.array(z.string().regex(/^TRIGGER_EVENT_[A-Z0-9_]+$/))
				.nonempty()
				.refine((types) => types.includes(trigger)),
		}),
		resource: z.object({
			id: z.string().min(1),
			type: z.literal(resourceType),
		}),
	});
}

const inspectionAssetUpdated = resourceEvent(
	'TRIGGER_EVENT_INSPECTION_ITEM_ASSET',
	'INSPECTION',
);
const inspectionStarted = resourceEvent(
	'TRIGGER_EVENT_INSPECTION_HAS_STARTED',
	'INSPECTION',
);
const inspectionCompletionChanged = resourceEvent(
	'TRIGGER_EVENT_INSPECTION_COMPLETED_STATUS',
	'INSPECTION',
);
const actionAssetUpdated = resourceEvent(
	'TRIGGER_EVENT_ACTION_ASSET_UPDATED',
	'ACTION',
);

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
		([key]) => key.toLowerCase() === 'x-safetyculture-signature',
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
	if (!value || !/^[a-f0-9]{64}$/i.test(value)) return false;
	const expected = createHmac('sha256', secret)
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(value, 'hex'));
}

// A one-use handoff between the guard and this receiver. Only a fresh,
// internal request can carry verification across an asynchronous caller hook.
const verified = new WeakSet<WebhookRequest>();

function receiver<T>(schema: z.ZodType<T>): CorsairWebhook<MittiContext, T, T> {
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
export const mittiWebhooks = {
	inspection: {
		assetUpdated: receiver(inspectionAssetUpdated),
		started: receiver(inspectionStarted),
		completionChanged: receiver(inspectionCompletionChanged),
	},
	action: {
		assetUpdated: receiver(actionAssetUpdated),
	},
};

function metadata<T extends z.ZodType>(payload: T, description: string) {
	return { description, payload, response: payload };
}
export const mittiWebhookSchemas = {
	'inspection.assetUpdated': metadata(
		inspectionAssetUpdated,
		'An inspection answer referencing an asset changed.',
	),
	'inspection.started': metadata(inspectionStarted, 'An inspection started.'),
	'inspection.completionChanged': metadata(
		inspectionCompletionChanged,
		'An inspection was marked complete or incomplete.',
	),
	'action.assetUpdated': metadata(
		actionAssetUpdated,
		'The asset linked to an action changed.',
	),
};

function eventName(body: RawWebhookRequest['body']) {
	const payload = parseBody(body);
	for (const [name, event] of Object.entries(mittiWebhookSchemas)) {
		if (event.payload.safeParse(payload).success) return name;
	}
	return null;
}
export function matchWebhook(request: RawWebhookRequest): boolean {
	const value = credential(request.headers);
	return !!value && eventName(request.body) !== null;
}

export const webhookContract = {
	verify,
	eventName: (request) => eventName(request.rawBody),
} as const satisfies PluginWebhookContract;

type DeliveryResult<T> = BeforeHookResult<MittiContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<MittiContext, T, T>,
	hooks?: {
		before?: (
			ctx: MittiContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: MittiContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		async before(ctx: MittiContext, args: WebhookRequest<T>) {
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
	hooks: MittiPluginOptions['webhookHooks'],
): MittiPluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		inspection: {
			assetUpdated: guard(
				mittiWebhooks.inspection.assetUpdated,
				hooks.inspection?.assetUpdated,
			),
			started: guard(
				mittiWebhooks.inspection.started,
				hooks.inspection?.started,
			),
			completionChanged: guard(
				mittiWebhooks.inspection.completionChanged,
				hooks.inspection?.completionChanged,
			),
		},
		action: {
			assetUpdated: guard(
				mittiWebhooks.action.assetUpdated,
				hooks.action?.assetUpdated,
			),
		},
	};
}
