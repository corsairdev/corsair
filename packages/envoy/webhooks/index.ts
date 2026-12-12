import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { EnvoyContext } from '../index';

const routing = z.string().regex(/^[a-z0-9][a-z0-9_-]{0,127}$/i);
const config = z.object({ secret: z.string().min(1), routingId: routing });
const identifier = z.union([z.string(), z.int()]);
const resource = z.object({ id: identifier });
const topics = {
	entrySignIn: 'entry_sign_in',
	entrySignOut: 'entry_sign_out',
	entryBlacklistReview: 'entry_blacklist_review',
	entryBlacklistDeny: 'entry_blacklist_deny',
	entryManuallyUpdated: 'entry_manually_updated',
	inviteCreated: 'invite_created',
	inviteUpdated: 'invite_updated',
	inviteRemoved: 'invite_removed',
	upcomingVisit: 'upcoming_visit',
	qrCodeSent: 'qr_code_sent',
	employeeInviteCreated: 'employee_invite_created',
	employeeInviteUpdated: 'employee_invite_updated',
	employeeUpcomingVisit: 'employee_upcoming_visit',
	employeeEntrySignIn: 'employee_entry_sign_in',
	employeeEntrySignOut: 'employee_entry_sign_out',
	employeeEntryBlacklistReview: 'employee_entry_blacklist_review',
	employeeEntryBlacklistDeny: 'employee_entry_blacklist_deny',
	locationCapacityUpdated: 'location_capacity_updated',
	deskSignIn: 'desk_sign_in',
	ticketCreated: 'ticket_created',
} as const;
const topicNames = new Set<string>(Object.values(topics));

export function matchEnvoyTenant(request: Pick<RawWebhookRequest, 'query'>) {
	const route = routing.safeParse(request.query?.routing_id);
	return route.success
		? { linkType: 'webhook_routing_id', externalId: route.data }
		: null;
}

export function matchesEnvoy(request: RawWebhookRequest) {
	const event = readBodyRecord(request)?.event;
	return (
		typeof event === 'string' &&
		topicNames.has(event) &&
		Boolean(matchEnvoyTenant(request))
	);
}

function eventSchema<T extends string>(topic: T) {
	return z.object({
		event: z.literal(topic),
		meta: z.object({
			location: resource.nullish(),
			company: resource.nullish(),
		}),
		payload: z.object({
			id: identifier.nullish(),
			type: z.string().nullish(),
			desk_id: identifier.nullish(),
			entry_id: identifier.nullish(),
			reservation_id: identifier.nullish(),
			location_id: identifier.nullish(),
		}),
	});
}

function webhook<T extends string>(topic: T) {
	const schema = eventSchema(topic);
	const handler: CorsairWebhook<
		EnvoyContext,
		unknown,
		z.output<typeof schema>
	> = {
		match: (request) => readBodyRecord(request)?.event === topic,
		handler: async (ctx, request) => {
			if (!request.hubVerified) {
				const settings = config.safeParse(JSON.parse(ctx.key || '{}'));
				const signature = Object.entries(request.headers).find(
					([name]) => name.toLowerCase() === 'x-envoy-signature',
				)?.[1];
				const raw = request.rawBody;
				if (
					!settings.success ||
					matchEnvoyTenant(request)?.externalId !== settings.data.routingId ||
					raw === undefined ||
					typeof signature !== 'string' ||
					!/^[A-Za-z0-9+/]{43}=$/.test(signature)
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Envoy webhook signature or routing ID.',
					};
				const expected = createHmac('sha256', settings.data.secret)
					.update(raw)
					.digest();
				const received = Buffer.from(signature, 'base64');
				if (!timingSafeEqual(expected, received))
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Envoy webhook signature.',
					};
			}
			// Event hooks receive resource IDs. Use the authenticated API for visitor details.
			const parsed = schema.safeParse(request.payload);
			return parsed.success
				? { success: true, data: parsed.data }
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid Envoy webhook payload.',
					};
		},
	};
	return { handler, schema };
}

type TopicMap = typeof topics;
type Events = {
	[K in keyof TopicMap]: ReturnType<typeof webhook<TopicMap[K]>>;
};
const events = Object.fromEntries(
	Object.entries(topics).map(([name, topic]) => [name, webhook(topic)]),
) as Events;

export const webhooks = {
	events: Object.fromEntries(
		Object.entries(events).map(([name, value]) => [name, value.handler]),
	) as {
		[K in keyof Events]: Events[K]['handler'];
	},
};

export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([name, value]) => [
		`events.${name}`,
		{ response: value.schema },
	]),
) as {
	[K in keyof Events as `events.${K}`]: { response: Events[K]['schema'] };
};
