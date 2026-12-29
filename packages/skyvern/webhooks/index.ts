import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import { sanitizeSkyvernRead } from '../endpoints/sanitize';
import type { InternalSkyvernPlugin, SkyvernContext } from '../index';

const descriptions = {
	completed: 'The run finished successfully.',
	failed: 'The run failed.',
	terminated: 'Skyvern terminated the run.',
	timed_out: 'The run exceeded its time limit.',
	canceled: 'The run was canceled.',
} as const;
type Event = keyof typeof descriptions;

const envelope = z.looseObject({
	run_id: z.string().min(1),
	run_type: z.string().min(1),
	output: z.unknown().optional(),
	failure_reason: z.string().nullish(),
	failure_category: z.string().nullish(),
	errors: z.array(z.unknown()).nullish(),
	step_count: z.number().int().nullish(),
	recording_url: z.string().nullish(),
	screenshot_urls: z.array(z.string()).nullish(),
	downloaded_files: z.array(z.unknown()).nullish(),
	app_url: z.string().nullish(),
	created_at: z.string().nullish(),
	finished_at: z.string().nullish(),
});

function schema<E extends Event>(event: E) {
	return envelope.extend({ status: z.literal(event) });
}

function hookResult<E extends Event>(event: E) {
	return schema(event).omit({
		recording_url: true,
		screenshot_urls: true,
		downloaded_files: true,
	});
}

function matchingEvent(request: RawWebhookRequest): Event | undefined {
	const parsed = envelope.safeParse(readBodyRecord(request));
	if (!parsed.success) return undefined;
	const event = parsed.data.status;
	return typeof event === 'string' && Object.hasOwn(descriptions, event)
		? (event as Event)
		: undefined;
}

export function matchSkyvernTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = request.query?.corsair_webhook_id;
	return typeof id === 'string' && id.length > 0
		? { linkType: 'webhook_route_id', externalId: id }
		: null;
}

export function matchSkyvernWebhook(request: RawWebhookRequest) {
	return matchingEvent(request) !== undefined;
}

// See the Skyvern production guide. The timestamp is informational and is not signed.
function verified(request: WebhookRequest, keys: string | undefined): boolean {
	if (request.hubVerified === true) return true;
	if (!keys || request.rawBody === undefined) return false;
	const keyHeaders = Object.entries(request.headers).filter(
		([key]) => key.toLowerCase() === 'x-skyvern-signature',
	);
	const signature = keyHeaders.length === 1 ? keyHeaders[0]?.[1] : undefined;
	if (typeof signature !== 'string' || !/^[\da-f]{64}$/i.test(signature))
		return false;
	const received = Buffer.from(signature, 'hex');
	const body = request.rawBody;
	return keys
		.split(/\s+/)
		.filter(Boolean)
		.some((key) =>
			timingSafeEqual(
				received,
				createHmac('sha256', key).update(body).digest(),
			),
		);
}

function hook<E extends Event>(
	event: E,
): CorsairWebhook<
	SkyvernContext,
	z.infer<ReturnType<typeof schema<E>>>,
	z.infer<ReturnType<typeof hookResult<E>>>
> {
	return {
		match: (request) => matchingEvent(request) === event,
		handler: async (ctx, request) => {
			if (!verified(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Skyvern webhook signature',
				};
			}
			const parsed = schema(event).safeParse(request.payload);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Skyvern webhook payload',
				};
			}
			const { recording_url, screenshot_urls, downloaded_files, ...data } =
				parsed.data;
			return {
				success: true,
				data: sanitizeSkyvernRead('runs.get', data) as z.infer<
					ReturnType<typeof hookResult<E>>
				>,
			};
		},
	};
}

const events = Object.keys(descriptions) as Event[];
export const skyvernWebhooks = Object.fromEntries(
	events.map((event) => [event, hook(event)]),
) as { [E in Event]: ReturnType<typeof hook<E>> };

export const skyvernWebhookSchemas = Object.fromEntries(
	events.map((event) => [
		event,
		{
			description: descriptions[event],
			payload: schema(event),
			response: hookResult(event),
		},
	]),
);

type Hooks = InternalSkyvernPlugin['webhookHooks'];

export function protectSkyvernWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([event, hook]) => {
			const before = hook?.before;
			if (!before || !Object.hasOwn(descriptions, event)) return [event, hook];
			return [
				event,
				{
					...hook,
					before(ctx: SkyvernContext, request: WebhookRequest<never>) {
						if (
							verified(request, ctx.key) &&
							schema(event as Event).safeParse(request.payload).success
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
