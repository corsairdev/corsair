import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { InternalStatsigPlugin, StatsigContext } from '..';

const eventSignatureMaxAgeMs = 5 * 60_000;
const timestampHeader = 'X-Statsig-Request-Timestamp';
const signatureHeader = 'X-Statsig-Signature';
const validationHeader = 'X-Statsig-Webhook-Key';

const eventsArray = z.array(z.looseObject({ eventName: z.string() }));
const eventBatch = z.union([eventsArray, z.looseObject({ data: eventsArray })]);
const validationRequest = z.looseObject({ review_id: z.string().min(1) });

function json(raw: unknown): unknown {
	try {
		return typeof raw === 'string' ? JSON.parse(raw) : raw;
	} catch {
		return undefined;
	}
}

function verifyEvent(
	headers: RawWebhookRequest['headers'],
	raw: string | undefined,
	secret: string,
) {
	const timestamp = getHeader(headers, timestampHeader);
	const signature = getHeader(headers, signatureHeader);
	if (
		!secret ||
		raw === undefined ||
		!timestamp ||
		!/^\d{13}$/.test(timestamp) ||
		Math.abs(Date.now() - Number(timestamp)) > eventSignatureMaxAgeMs ||
		!signature ||
		!/^v0=[0-9a-f]{64}$/i.test(signature)
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(`v0:${timestamp}:${raw}`)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature.slice(3), 'hex'));
}

function hash(value: string) {
	return createHash('sha256').update(value).digest();
}

function verifyValidation(
	headers: RawWebhookRequest['headers'],
	_: string | undefined,
	secret: string,
) {
	const key = getHeader(headers, validationHeader);
	return Boolean(secret && key && timingSafeEqual(hash(key), hash(secret)));
}

type Verifier = (
	headers: RawWebhookRequest['headers'],
	raw: string | undefined,
	secret: string,
) => boolean;

function webhook<S extends z.ZodType>(
	schema: S,
	header: string,
	verify: Verifier,
): CorsairWebhook<StatsigContext, unknown, z.output<S>> {
	return {
		match: (request) =>
			Boolean(
				getHeader(request.headers, header) &&
					schema.safeParse(json(request.body)).success,
			),
		handler: async (ctx, request) => {
			const raw =
				request.rawBody ??
				(typeof request.payload === 'string' ? request.payload : undefined);
			if (!request.hubVerified && !verify(request.headers, raw, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Statsig webhook authentication',
				};
			const payload = schema.safeParse(json(raw ?? request.payload));
			return payload.success
				? { success: true, data: payload.data }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid Statsig webhook payload',
					};
		},
	};
}

type Hooks = InternalStatsigPlugin['webhookHooks'];

export function protectStatsigEventHooks(hooks: Hooks): Hooks {
	const hook = hooks?.events?.received;
	const before = hook?.before;
	if (!hook || !before) return hooks;
	return {
		...hooks,
		events: {
			received: {
				before(ctx, request) {
					const raw =
						request.rawBody ??
						(typeof request.payload === 'string' ? request.payload : undefined);
					return request.hubVerified ||
						verifyEvent(request.headers, raw, ctx.key)
						? before.call(hook, ctx, request)
						: { ctx, args: request, continue: true };
				},
				after: hook.after?.bind(hook),
			},
		},
	};
}

const events = webhook(eventBatch, signatureHeader, verifyEvent);
const validation = webhook(
	validationRequest,
	validationHeader,
	verifyValidation,
);
export const statsigWebhooks = {
	events: { received: events },
	changes: { validate: validation },
} as const;
export const statsigWebhookSchemas = {
	'events.received': {
		payload: eventBatch,
		response: eventBatch,
		description: 'Statsig Event Webhook batch.',
	},
	'changes.validate': {
		payload: validationRequest,
		response: validationRequest,
		description: 'Statsig pre-commit validation request.',
	},
};

export function matchStatsigWebhook(request: RawWebhookRequest): boolean {
	return events.match(request) || validation.match(request);
}
