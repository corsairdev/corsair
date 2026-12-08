import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { SmartleadContext } from '../index';

export const smartleadEvents = {
	emailSent: 'EMAIL_SENT',
	firstEmailSent: 'FIRST_EMAIL_SENT',
	emailOpened: 'EMAIL_OPEN',
	emailLinkClicked: 'EMAIL_LINK_CLICK',
	emailReplied: 'EMAIL_REPLY',
	emailBounced: 'EMAIL_BOUNCE',
	leadUnsubscribed: 'LEAD_UNSUBSCRIBED',
	leadCategoryUpdated: 'LEAD_CATEGORY_UPDATED',
	campaignStatusChanged: 'CAMPAIGN_STATUS_CHANGED',
	untrackedReplyReceived: 'UNTRACKED_REPLIES',
	manualStepReached: 'MANUAL_STEP_REACHED',
	manualReplySent: 'MANUAL_REPLY_SENT',
} as const;

type Events = typeof smartleadEvents;
type EventType = Events[keyof Events];

function header(headers: RawWebhookRequest['headers'], key: string) {
	for (const [name, value] of Object.entries(headers)) {
		if (name.toLowerCase() === key && typeof value === 'string') return value;
	}
}

function decoded(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body) as unknown;
	} catch {
		return undefined;
	}
}

const externalId = z
	.union([z.number().int().positive(), z.string().regex(/^[1-9]\d*$/)])
	.nullish();
const routingSchema = z.object({
	event_type: z.string(),
	webhook_id: externalId,
});

function schemaFor<T extends EventType>(type: T) {
	return z.looseObject({
		event_type: z.literal(type),
		webhook_id: externalId,
		campaign_id: externalId,
		app_url: z.string().nullish(),
		event_id: z.string().nullish(),
		campaign_name: z.string().nullish(),
		sequence_number: z.number().nullish(),
		is_test: z.boolean().nullish(),
	});
}

type Event<T extends EventType> = z.output<ReturnType<typeof schemaFor<T>>>;

const eventTypes = new Set<string>(Object.values(smartleadEvents));

export function matchSmartleadWebhook(request: RawWebhookRequest) {
	const data = routingSchema.safeParse(decoded(request.body)).data;
	return Boolean(
		data &&
			eventTypes.has(data.event_type) &&
			header(request.headers, 'webhook-id') &&
			header(request.headers, 'webhook-signature'),
	);
}

export function matchSmartleadTenant(request: RawWebhookRequest) {
	if (!matchSmartleadWebhook(request)) return null;
	const webhookId = routingSchema.safeParse(decoded(request.body)).data
		?.webhook_id;
	return webhookId
		? { linkType: 'webhook_id', externalId: String(webhookId) }
		: null;
}

export function verifySmartleadWebhook(
	request: WebhookRequest,
	secret: string,
	now = Date.now(),
) {
	const id = header(request.headers, 'webhook-id');
	const timestamp = header(request.headers, 'webhook-timestamp');
	const signature = header(request.headers, 'webhook-signature');
	if (
		!request.rawBody ||
		!id ||
		!timestamp ||
		!signature ||
		!/^\d+$/.test(timestamp) ||
		Math.abs(now / 1000 - Number(timestamp)) > 300 ||
		!/^whsec_[A-Za-z0-9+/]+={0,2}$/.test(secret)
	)
		return false;
	const key = Buffer.from(secret.slice(6), 'base64');
	if (key.length < 24 || key.length > 64) return false;
	const digest = createHmac('sha256', key)
		.update(`${id}.${timestamp}.${request.rawBody}`)
		.digest();
	return signature.split(/\s+/).some((candidate) => {
		if (!/^v1,[A-Za-z0-9+/]{43}=$/.test(candidate)) return false;
		return timingSafeEqual(Buffer.from(candidate.slice(3), 'base64'), digest);
	});
}

const privateField =
	/^(?:(?:[a-z]+_)?email(?:_address|_body)?|(?:[a-z]+_)?name|secret_key|from|to|(?:[a-z]+_)?subject|body|(?:custom_email_)?message|reply_text|phone(?:_number)?)$/i;

function redactCampaignEvent(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(redactCampaignEvent);
	if (value && typeof value === 'object') {
		return Object.fromEntries(
			Object.entries(value)
				.filter(([key]) => key === 'campaign_name' || !privateField.test(key))
				.map(([key, inner]) => [key, redactCampaignEvent(inner)]),
		);
	}
	return value;
}

function handlerFor<T extends EventType>(
	type: T,
): CorsairWebhook<SmartleadContext, unknown, Event<T>> {
	const payload = schemaFor(type);
	return {
		match: (request) =>
			routingSchema.safeParse(decoded(request.body)).data?.event_type === type,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifySmartleadWebhook(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Smartlead signature',
				};
			}
			const parsed = payload.safeParse(
				decoded(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Smartlead event',
				};
			}
			const data = redactCampaignEvent(parsed.data);
			return { success: true, statusCode: 200, data: data as Event<T> };
		},
	};
}

export const smartleadWebhooksNested = {
	events: Object.fromEntries(
		Object.entries(smartleadEvents).map(([name, type]) => [
			name,
			handlerFor(type),
		]),
	) as {
		[K in keyof Events]: CorsairWebhook<
			SmartleadContext,
			unknown,
			Event<Events[K]>
		>;
	},
};

export const smartleadWebhookSchemas = Object.fromEntries(
	Object.entries(smartleadEvents).map(([name, type]) => [
		`events.${name}`,
		{
			description: `Smartlead webhook for ${type}.`,
			get payload() {
				return schemaFor(type);
			},
		},
	]),
) as unknown as {
	[K in keyof Events as `events.${K}`]: {
		description: string;
		payload: z.ZodType<Event<Events[K]>>;
	};
};
