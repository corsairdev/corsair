import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import type { InternalStatsigPlugin, StatsigContext } from '..';

const eventSignatureMaxAgeMs = 5 * 60_000;
const timestampHeader = 'X-Statsig-Request-Timestamp';
const signatureHeader = 'X-Statsig-Signature';
const validationHeader = 'X-Statsig-Webhook-Key';
const verifiedAfterHook = new WeakSet<object>();

function signedBody(request: { rawBody?: string; payload: unknown }) {
	return (
		request.rawBody ??
		(typeof request.payload === 'string' ? request.payload : undefined)
	);
}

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
			const raw = signedBody(request);
			const verified =
				verify === verifyEvent && verifiedAfterHook.delete(request);
			if (
				!request.hubVerified &&
				!verified &&
				!verify(request.headers, raw, ctx.key)
			)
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
				async before(ctx, request) {
					if (request.hubVerified) return before.call(hook, ctx, request);
					const raw = signedBody(request);
					const key = ctx.key;
					if (!verifyEvent(request.headers, raw, key)) {
						return { ctx, args: request, continue: true as const };
					}
					const timestamp = getHeader(request.headers, timestampHeader);
					const signature = getHeader(request.headers, signatureHeader);
					const result = await before.call(hook, ctx, request);
					if (
						result.continue &&
						result.args === request &&
						result.ctx.key === key &&
						signedBody(result.args) === raw &&
						getHeader(result.args.headers, timestampHeader) === timestamp &&
						getHeader(result.args.headers, signatureHeader) === signature
					) {
						// A fresh request object carries the decision only to this handler call.
						const args = { ...result.args };
						verifiedAfterHook.add(args);
						return { ...result, args };
					}
					return result;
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
