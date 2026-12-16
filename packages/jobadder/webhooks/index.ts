import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { asRecord } from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { JobAdderContext, JobAdderPluginOptions } from '../index';
import { maskJobAdderOutput } from '../privacy';
import { jobadderEventNames } from './event-names';

const webhookIdHeader = 'x-jobadder-webhookid';
const webhookId = z.uuid();
const settings = z.object({
	id: webhookId,
	authorization: z.string().trim().min(1),
});

type WebhookSettingsContext = {
	tenantId?: string;
	options?: Pick<JobAdderPluginOptions, 'webhookId' | 'webhookAuthorization'>;
	keys?: {
		get_webhook_id: () => Promise<string | null>;
		get_webhook_authorization: () => Promise<string | null>;
	};
};

export async function webhookSettings(ctx: WebhookSettingsContext) {
	const [id, authorization] = await Promise.all([
		tryGetStoredKey(() => ctx.keys?.get_webhook_id?.()),
		tryGetStoredKey(() => ctx.keys?.get_webhook_authorization?.()),
	]);
	const options =
		(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
	return {
		id: (id || options?.webhookId)?.toLowerCase(),
		authorization: authorization || options?.webhookAuthorization,
	};
}

function parseSettings(key?: string) {
	try {
		return settings.parse(JSON.parse(key ?? '{}'));
	} catch {
		return undefined;
	}
}

const envelope = z.looseObject({
	apiVersion: z.literal(2),
	event: z.enum(jobadderEventNames),
	eventId: z.uuid(),
	eventDate: z.iso.datetime({ offset: true }),
	eventData: z.looseObject({}).nullish(),
	eventUser: z.looseObject({}).nullish(),
});
type Delivery = z.infer<typeof envelope>;
type EventName = Delivery['event'];

export function matchJobAdderWebhook(request: RawWebhookRequest) {
	return (
		webhookId.safeParse(request.headers[webhookIdHeader]).success &&
		envelope.safeParse(request.body).success
	);
}

export function matchJobAdderTenant(request: RawWebhookRequest) {
	const id = webhookId.safeParse(request.headers[webhookIdHeader]);
	return id.success
		? { linkType: 'webhook_id', externalId: id.data.toLowerCase() }
		: null;
}

function equalsAuthorization(left: string, right: string) {
	const actual = Buffer.from(left);
	const expected = Buffer.from(right);
	return actual.length === expected.length && timingSafeEqual(actual, expected);
}

// A delivery can contain people’s contact details in eventUser and in its record.
function maskEvent(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(maskEvent);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !/(?:email|mobile|phone)/i.test(key))
			.map(([key, child]) => [key, maskEvent(child)]),
	);
}

function handler(
	event: EventName,
): CorsairWebhook<JobAdderContext, Delivery, Delivery> {
	return {
		match: (request) => asRecord(request.body)?.event === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified) {
				const saved = parseSettings(ctx.key);
				const received = request.headers.authorization;
				const id = request.headers[webhookIdHeader];
				if (
					!saved ||
					typeof received !== 'string' ||
					typeof id !== 'string' ||
					saved.id !== id.toLowerCase() ||
					!equalsAuthorization(received, saved.authorization)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid JobAdder webhook credentials',
					};
				}
			}
			const payload = envelope.safeParse(
				maskEvent(maskJobAdderOutput(request.payload)),
			);
			if (!payload.success || payload.data.event !== event) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid JobAdder webhook event',
				};
			}
			return { success: true, statusCode: 200, data: payload.data };
		},
	};
}

export const jobadderWebhooks = {
	events: Object.fromEntries(
		jobadderEventNames.map((event) => [event, handler(event)]),
	) as Record<EventName, ReturnType<typeof handler>>,
};
export const jobadderWebhookSchemas = Object.fromEntries(
	jobadderEventNames.map((event) => [
		`events.${event}`,
		{ response: envelope.extend({ event: z.literal(event) }) },
	]),
);
