import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { firstString, readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { InternalSumblePlugin, SumbleContext } from '../index';

export function matchSumbleTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const configId = readBodyRecord(request)?.webhook_config_id;
	return typeof configId === 'number' &&
		Number.isSafeInteger(configId) &&
		configId > 0
		? { linkType: 'webhook_routing_id', externalId: String(configId) }
		: null;
}

export function sumbleSignatureMac(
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

export function verifySumbleSignature(
	request: WebhookRequest,
	secret: string,
	now = Date.now(),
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
		request.payload === null ||
		!('id' in request.payload) ||
		request.payload.id !== id
	)
		return false;
	if (Math.abs(Math.floor(now / 1000) - Number(timestamp)) > 300) return false;
	const key = Buffer.from(encoded, 'base64');
	if (key.length === 0) return false;
	const expected = sumbleSignatureMac(key, id, timestamp, request.rawBody);
	return signatures.split(/\s+/).some((entry) => {
		const signature = entry.match(/^v1,([A-Za-z0-9+/]{43}=)$/)?.[1];
		return Boolean(
			signature && timingSafeEqual(Buffer.from(signature, 'base64'), expected),
		);
	});
}

const envelope = z.looseObject({
	id: z.string().uuid(),
	schema_version: z.literal(1),
	created_at: z.string(),
	webhook_config_id: z.number().int().positive(),
	test: z.boolean(),
});

function defineEvent<T extends string, D extends z.ZodType>(type: T, data: D) {
	const payload = envelope.extend({ type: z.literal(type), data });
	const webhook: CorsairWebhook<
		SumbleContext,
		unknown,
		z.output<typeof payload>
	> = {
		match: (request) => readBodyRecord(request)?.type === type,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verifySumbleSignature(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Sumble signature',
				};
			}
			const parsed = payload.safeParse(request.payload);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Sumble event',
				};
			return { success: true, data: parsed.data };
		},
	};
	return { payload, webhook };
}
const raw = defineEvent(
	'signal.raw.created',
	z.looseObject({
		signal: z.looseObject({ signal_id: z.number().int() }),
		organization: z.looseObject({}),
	}),
);
const priority = defineEvent(
	'signal.priority.created',
	z.looseObject({
		id: z.number().int(),
		headline: z.string(),
		content: z.string(),
		signal_ids: z.array(z.number().int()),
	}),
);

export const sumbleWebhooksNested = {
	signals: { rawCreated: raw.webhook, priorityCreated: priority.webhook },
};
export const sumbleWebhookSchemas = {
	'signals.rawCreated': {
		description: 'Sumble created a raw signal.',
		payload: raw.payload,
	},
	'signals.priorityCreated': {
		description: 'Sumble created a priority signal.',
		payload: priority.payload,
	},
};
export function matchSumbleWebhook(request: RawWebhookRequest) {
	return (
		Boolean(firstString([request.headers['webhook-signature']])) &&
		Object.values(sumbleWebhooksNested.signals).some((event) =>
			event.match(request),
		)
	);
}

type Hooks = InternalSumblePlugin['webhookHooks'];
type Before = (
	ctx: SumbleContext,
	request: WebhookRequest,
) =>
	| BeforeHookResult<SumbleContext, WebhookRequest>
	| Promise<BeforeHookResult<SumbleContext, WebhookRequest>>;

function guardHook<T extends { before?: Before }>(hook: T | undefined) {
	const before = hook?.before;
	if (!before) return hook;
	return {
		...hook,
		before(ctx: SumbleContext, request: WebhookRequest) {
			if (request.hubVerified || verifySumbleSignature(request, ctx.key))
				return before(ctx, request);
			return { ctx, args: request, continue: true as const };
		},
	};
}

export function protectSumbleWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks?.signals) return hooks;
	return {
		signals: {
			rawCreated: guardHook(hooks.signals.rawCreated),
			priorityCreated: guardHook(hooks.signals.priorityCreated),
		},
	};
}
