import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { LivestormContext } from '../index';

const eventTypes = {
	eventCreated: 'event.created',
	eventPublished: 'event.published',
	sessionCreated: 'session.created',
	sessionStarted: 'session.started',
	sessionEnded: 'session.ended',
	personRegistered: 'people.registered',
	personAttended: 'people.attended',
	personNotAttended: 'people.not_attended',
	personWatchedReplay: 'people.watched_replay',
	jobEnded: 'job.ended',
} as const;
type EventName = keyof typeof eventTypes;

const webhookMeta = z.looseObject({
	id: z.string().min(1),
	event: z.string().min(1),
	organization_id: z.string().min(1),
});
const resource = z.looseObject({
	id: z.string().min(1),
	type: z.string().min(1),
	attributes: z.looseObject({}),
	meta: z.looseObject({ webhook: webhookMeta }),
});
const envelope = z.looseObject({
	data: resource,
	included: z.array(z.looseObject({})).optional(),
});
type LivestormWebhookResult = {
	data: Pick<z.infer<typeof resource>, 'id' | 'type'> & {
		meta: { webhook: z.infer<typeof webhookMeta> };
	};
};

const keySettings = z.object({
	organizationId: z.string().min(1),
	secret: z.string().min(1),
});
const SIGNATURE_HEADER = 'x-livestorm-signature';
const MAX_AGE_SECONDS = 5;

function parseJson(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function headerOf(headers: RawWebhookRequest['headers']) {
	return Object.entries(headers).find(
		([name]) => name.toLowerCase() === SIGNATURE_HEADER,
	)?.[1];
}

export function matchLivestormWebhook(request: RawWebhookRequest): boolean {
	const parsed = envelope.safeParse(parseJson(request.body));
	return (
		parsed.success &&
		Object.values(eventTypes).some(
			(event) => event === parsed.data.data.meta.webhook.event,
		)
	);
}

export function matchLivestormTenant(request: RawWebhookRequest) {
	const parsed = envelope.safeParse(parseJson(request.body));
	return parsed.success
		? {
				linkType: 'webhook_organization_id',
				externalId: parsed.data.data.meta.webhook.organization_id,
			}
		: null;
}

function verifies(raw: string, header: string, secret: string): boolean {
	const match = /^(\d{1,16}),([a-fA-F0-9]{64})$/.exec(header.trim());
	const timestamp = match?.[1];
	const digest = match?.[2];
	if (!timestamp || !digest) return false;
	const age = Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp));
	if (age > MAX_AGE_SECONDS) return false;
	const expected = createHash('sha256')
		.update(timestamp)
		.update(secret)
		.update(raw)
		.digest();
	return timingSafeEqual(expected, Buffer.from(digest, 'hex'));
}

function compile(name: EventName, event: (typeof eventTypes)[EventName]) {
	const payload = envelope.extend({
		data: resource.extend({
			meta: z.looseObject({
				webhook: webhookMeta.extend({ event: z.literal(event) }),
			}),
		}),
	});
	const webhook: CorsairWebhook<
		LivestormContext,
		unknown,
		LivestormWebhookResult
	> = {
		match: (request) => payload.safeParse(parseJson(request.body)).success,
		handler: async (ctx, request) => {
			const body = request.hubVerified
				? request.payload
				: (request.rawBody ?? request.payload);
			const parsed = payload.safeParse(parseJson(body));
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Livestorm delivery',
				};
			const settings = keySettings.safeParse(parseJson(ctx.key));
			const received = headerOf(request.headers);
			if (
				!request.hubVerified &&
				(!settings.success ||
					parsed.data.data.meta.webhook.organization_id !==
						settings.data.organizationId ||
					typeof received !== 'string' ||
					typeof request.rawBody !== 'string' ||
					!verifies(request.rawBody, received, settings.data.secret))
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Livestorm webhook signature or organization',
				};
			const { id, type, meta } = parsed.data.data;
			const { id: subscriptionId, event, organization_id } = meta.webhook;
			return {
				success: true,
				statusCode: 200,
				data: {
					data: {
						id,
						type,
						meta: { webhook: { id: subscriptionId, event, organization_id } },
					},
				},
			};
		},
	};
	return {
		name,
		payload,
		webhook,
		description: `Livestorm sends ${event} when the subscribed activity occurs.`,
	};
}

const compiled = (
	Object.entries(eventTypes) as Array<
		[EventName, (typeof eventTypes)[EventName]]
	>
).map(([name, event]) => compile(name, event));

export const livestormWebhooks = {
	events: Object.fromEntries(
		compiled.map(({ name, webhook }) => [name, webhook]),
	) as Record<EventName, ReturnType<typeof compile>['webhook']>,
};

export const livestormWebhookSchemas = Object.fromEntries(
	compiled.map(({ name, payload, description }) => [
		`events.${name}`,
		{ payload, description },
	]),
);
