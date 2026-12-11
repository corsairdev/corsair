import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { verifyHmacSignatureWithPrefix } from 'corsair/http';
import { z } from 'zod';
import type { InternalVlmRunPlugin, VlmRunContext } from '../index';

const events = ['completed', 'failed'] as const;
type Event = (typeof events)[number];

function schema<E extends Event>(status: E) {
	return z.looseObject({
		id: z.string().min(1),
		status: z.literal(status),
		domain: z.string().nullish(),
		created_at: z.string().nullish(),
		completed_at: z.string().nullish(),
		usage: z.looseObject({}).nullish(),
		response: z.unknown().optional(),
		error: z.string().nullish(),
		fallback: z.boolean().optional(),
	});
}

function verified(request: WebhookRequest, key: string | undefined) {
	if (request.hubVerified === true) return true;
	const signature = Object.entries(request.headers).find(
		([name]) => name.toLowerCase() === 'x-vlmrun-signature',
	)?.[1];
	if (!key || typeof signature !== 'string' || request.rawBody === undefined)
		return false;
	return verifyHmacSignatureWithPrefix(
		request.rawBody,
		key,
		signature,
		'sha256=',
	);
}

function match<E extends Event>(event: E, request: RawWebhookRequest) {
	return schema(event).safeParse(readBodyRecord(request)).success;
}

export function matchVlmRunTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = request.query?.corsair_webhook_id;
	return typeof id === 'string' && id.length > 0
		? { linkType: 'webhook_route_id', externalId: id }
		: null;
}

export function matchVlmRunWebhook(request: RawWebhookRequest) {
	return events.some((event) => match(event, request));
}

function defineEvent<E extends Event>(
	event: E,
): CorsairWebhook<
	VlmRunContext,
	z.infer<ReturnType<typeof schema<E>>>,
	z.infer<ReturnType<typeof schema<E>>>
> {
	return {
		match: (request) => match(event, request),
		handler: async (ctx, request) => {
			if (!verified(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid VLM Run webhook signature',
				};
			const parsed = schema(event).safeParse(request.payload);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid VLM Run prediction payload',
				};
			return { success: true, data: parsed.data };
		},
	};
}

export const vlmrunWebhooks = {
	completed: defineEvent('completed'),
	failed: defineEvent('failed'),
};

export const vlmrunWebhookSchemas = {
	completed: {
		description:
			'An asynchronous extraction finished and returned its prediction.',
		payload: schema('completed'),
		response: schema('completed'),
	},
	failed: {
		description:
			'An asynchronous extraction failed. The payload includes its prediction ID and failure reason.',
		payload: schema('failed'),
		response: schema('failed'),
	},
};

type Hooks = InternalVlmRunPlugin['webhookHooks'];
export function protectVlmRunHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		events.map((event) => {
			const hook = hooks[event];
			const before = hook?.before;
			if (!before) return [event, hook];
			return [
				event,
				{
					...hook,
					before(ctx: VlmRunContext, request: WebhookRequest<never>) {
						if (
							verified(request, ctx.key) &&
							schema(event).safeParse(request.payload).success
						)
							return before(ctx, request);
						return { ctx, args: request, continue: true };
					},
				},
			];
		}),
	) as Hooks;
}
