import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { InternalPromptLayerPlugin, PromptLayerContext } from '../index';
import { eventDescriptions } from './events';

type Event = keyof typeof eventDescriptions;
const envelope = z.looseObject({
	event_type: z.string(),
	details: z.looseObject({}),
	workspace_id: z.number().int().positive(),
	user_id: z.number().int().nullish(),
	user_name: z.string().nullish(),
	user_email: z.string().nullish(),
	timestamp: z.string().nullish(),
});

function eventPayload<E extends Event>(event: E) {
	return envelope.extend({ event_type: z.literal(event) });
}

function eventResponse<E extends Event>(event: E) {
	return eventPayload(event)
		.omit({ user_email: true, user_name: true })
		.strip();
}

function workspaceId(request: RawWebhookRequest): number | undefined {
	const body = readBodyRecord(request);
	const id = body?.workspace_id;
	return typeof id === 'number' && Number.isSafeInteger(id) && id > 0
		? id
		: undefined;
}

export function matchPromptLayerWebhook(request: RawWebhookRequest): boolean {
	const event = readBodyRecord(request)?.event_type;
	return (
		typeof event === 'string' &&
		Object.hasOwn(eventDescriptions, event) &&
		workspaceId(request) !== undefined
	);
}

export function matchPromptLayerTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = workspaceId(request);
	return id === undefined
		? null
		: { linkType: 'workspace_id', externalId: String(id) };
}

function quoted(value: string): string {
	return JSON.stringify(value).replace(
		/[\u007f-\uffff]/g,
		(character) =>
			`\\u${character.charCodeAt(0).toString(16).padStart(4, '0')}`,
	);
}

// PromptLayer's signing guide hashes Python json.dumps(payload, sort_keys=True).
// JSON.parse cannot preserve Python number spelling (for example 2.0 or 1e-07)
// or integers beyond JavaScript safe precision. Those signatures may fail.
function canonicalJson(value: unknown): string {
	if (typeof value === 'string') return quoted(value);
	if (Array.isArray(value)) return `[${value.map(canonicalJson).join(', ')}]`;
	if (value !== null && typeof value === 'object') {
		const fields = Object.entries(value).sort(([a], [b]) =>
			a < b ? -1 : a > b ? 1 : 0,
		);
		return `{${fields.map(([key, child]) => `${quoted(key)}: ${canonicalJson(child)}`).join(', ')}}`;
	}
	return JSON.stringify(value);
}

function validSignature(
	request: RawWebhookRequest,
	secret: string | undefined,
): boolean {
	if (!secret) return false;
	const matchingHeaders = Object.entries(request.headers).filter(
		([key]) => key.toLowerCase() === 'x-promptlayer-signature',
	);
	const signature =
		matchingHeaders.length === 1 ? matchingHeaders[0]?.[1] : undefined;
	if (typeof signature !== 'string' || !/^[a-f\d]{64}$/i.test(signature))
		return false;
	const signed = createHmac('sha256', secret)
		.update(canonicalJson(readBodyRecord(request)))
		.digest();
	return timingSafeEqual(signed, Buffer.from(signature, 'hex'));
}

function defineEvent<E extends Event>(
	event: E,
): CorsairWebhook<
	PromptLayerContext,
	z.infer<ReturnType<typeof eventPayload<E>>>,
	z.infer<ReturnType<typeof eventResponse<E>>>
> {
	return {
		match: (request) =>
			readBodyRecord(request)?.event_type === event &&
			workspaceId(request) !== undefined,
		handler: async (ctx, request) => {
			const raw = { body: request.payload, headers: request.headers };
			if (request.hubVerified !== true && !validSignature(raw, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid PromptLayer webhook signature',
				};
			}
			const parsed = eventPayload(event).safeParse(request.payload);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid PromptLayer webhook payload',
				};
			}
			const { user_email, user_name, ...data } = parsed.data;
			return { success: true, data };
		},
	};
}

const events = Object.keys(eventDescriptions) as Event[];
export const promptlayerWebhooks = Object.fromEntries(
	events.map((event) => [event, defineEvent(event)]),
) as { [E in Event]: ReturnType<typeof defineEvent<E>> };

export const promptlayerWebhookSchemas = Object.fromEntries(
	events.map((event) => [
		event,
		{
			description: eventDescriptions[event],
			payload: eventPayload(event),
			response: eventResponse(event),
		},
	]),
);

type Hooks = InternalPromptLayerPlugin['webhookHooks'];

export function protectPromptLayerWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([event, hook]) => {
			const before = hook?.before;
			if (!before || !Object.hasOwn(eventDescriptions, event))
				return [event, hook];
			return [
				event,
				{
					...hook,
					before(ctx: PromptLayerContext, request: WebhookRequest<never>) {
						const trusted =
							request.hubVerified === true ||
							validSignature(
								{ body: request.payload, headers: request.headers },
								ctx.key,
							);
						if (
							trusted &&
							eventPayload(event as Event).safeParse(request.payload).success
						) {
							return before(ctx, request);
						}
						return { ctx, args: request, continue: true };
					},
				},
			];
		}),
	) as Hooks;
}
