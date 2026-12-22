import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import type { z } from 'zod';
import { withoutBearerFields } from '../client';
import { polarDefinitions } from '../endpoints/manifest';
import { getPolarDefinitionSchema } from '../endpoints/openapi-schema';
import type { InternalPolarPlugin, PolarContext } from '../index';
import { subscribePolar, unsubscribePolar } from './subscribe';

/**
 * Every event Polar's 2026-10 spec documents (its `webhooks` section), by
 * Corsair group and action, with the payload schema that describes it.
 * `org` is where the delivery names the organization it belongs to, used to
 * route it to a tenant; member and customer seat events name none.
 */
const EVENTS = {
	checkout: {
		created: ['checkout.created', 'WebhookCheckoutCreatedPayload', 'own'],
		updated: ['checkout.updated', 'WebhookCheckoutUpdatedPayload', 'own'],
		expired: ['checkout.expired', 'WebhookCheckoutExpiredPayload', 'own'],
	},
	customer: {
		created: ['customer.created', 'WebhookCustomerCreatedPayload', 'own'],
		updated: ['customer.updated', 'WebhookCustomerUpdatedPayload', 'own'],
		deleted: ['customer.deleted', 'WebhookCustomerDeletedPayload', 'own'],
		stateChanged: [
			'customer.state_changed',
			'WebhookCustomerStateChangedPayload',
			'own',
		],
	},
	customerSeat: {
		assigned: [
			'customer_seat.assigned',
			'WebhookCustomerSeatAssignedPayload',
			'none',
		],
		claimed: [
			'customer_seat.claimed',
			'WebhookCustomerSeatClaimedPayload',
			'none',
		],
		revoked: [
			'customer_seat.revoked',
			'WebhookCustomerSeatRevokedPayload',
			'none',
		],
	},
	member: {
		created: ['member.created', 'WebhookMemberCreatedPayload', 'none'],
		updated: ['member.updated', 'WebhookMemberUpdatedPayload', 'none'],
		deleted: ['member.deleted', 'WebhookMemberDeletedPayload', 'none'],
	},
	order: {
		created: ['order.created', 'WebhookOrderCreatedPayload', 'customer'],
		updated: ['order.updated', 'WebhookOrderUpdatedPayload', 'customer'],
		paid: ['order.paid', 'WebhookOrderPaidPayload', 'customer'],
		refunded: ['order.refunded', 'WebhookOrderRefundedPayload', 'customer'],
	},
	subscription: {
		created: [
			'subscription.created',
			'WebhookSubscriptionCreatedPayload',
			'customer',
		],
		updated: [
			'subscription.updated',
			'WebhookSubscriptionUpdatedPayload',
			'customer',
		],
		active: [
			'subscription.active',
			'WebhookSubscriptionActivePayload',
			'customer',
		],
		canceled: [
			'subscription.canceled',
			'WebhookSubscriptionCanceledPayload',
			'customer',
		],
		uncanceled: [
			'subscription.uncanceled',
			'WebhookSubscriptionUncanceledPayload',
			'customer',
		],
		cycled: [
			'subscription.cycled',
			'WebhookSubscriptionCycledPayload',
			'customer',
		],
		revoked: [
			'subscription.revoked',
			'WebhookSubscriptionRevokedPayload',
			'customer',
		],
		pastDue: [
			'subscription.past_due',
			'WebhookSubscriptionPastDuePayload',
			'customer',
		],
		paused: [
			'subscription.paused',
			'WebhookSubscriptionPausedPayload',
			'customer',
		],
		resumed: [
			'subscription.resumed',
			'WebhookSubscriptionResumedPayload',
			'customer',
		],
		migrated: [
			'subscription.migrated',
			'WebhookSubscriptionMigratedPayload',
			'customer',
		],
	},
	refund: {
		created: ['refund.created', 'WebhookRefundCreatedPayload', 'own'],
		updated: ['refund.updated', 'WebhookRefundUpdatedPayload', 'own'],
	},
	dispute: {
		created: ['dispute.created', 'WebhookDisputeCreatedPayload', 'customer'],
		updated: ['dispute.updated', 'WebhookDisputeUpdatedPayload', 'customer'],
	},
	product: {
		created: ['product.created', 'WebhookProductCreatedPayload', 'own'],
		updated: ['product.updated', 'WebhookProductUpdatedPayload', 'own'],
	},
	discount: {
		created: ['discount.created', 'WebhookDiscountCreatedPayload', 'own'],
		updated: ['discount.updated', 'WebhookDiscountUpdatedPayload', 'own'],
		deleted: ['discount.deleted', 'WebhookDiscountDeletedPayload', 'own'],
	},
	organization: {
		updated: [
			'organization.updated',
			'WebhookOrganizationUpdatedPayload',
			'self',
		],
	},
	benefit: {
		created: ['benefit.created', 'WebhookBenefitCreatedPayload', 'own'],
		updated: ['benefit.updated', 'WebhookBenefitUpdatedPayload', 'own'],
	},
	benefitGrant: {
		created: [
			'benefit_grant.created',
			'WebhookBenefitGrantCreatedPayload',
			'customer',
		],
		updated: [
			'benefit_grant.updated',
			'WebhookBenefitGrantUpdatedPayload',
			'customer',
		],
		cycled: [
			'benefit_grant.cycled',
			'WebhookBenefitGrantCycledPayload',
			'customer',
		],
		revoked: [
			'benefit_grant.revoked',
			'WebhookBenefitGrantRevokedPayload',
			'customer',
		],
	},
} as const;

/** Where a delivery names its organization: `data.organization_id`, `data.customer.organization_id`, `data.id` or nowhere. */
type OrgPlace = 'own' | 'customer' | 'self' | 'none';
type Events = typeof EVENTS;
type Group = keyof Events;
type EventEntry = readonly [string, string, OrgPlace];

/** The Polar event type (`order.paid`) for each Corsair path (`order.paid`, `subscription.pastDue`). */
export const POLAR_WEBHOOK_EVENTS: Readonly<Record<string, string>> =
	Object.fromEntries(
		Object.entries(EVENTS).flatMap(([group, actions]) =>
			Object.entries(actions as Record<string, EventEntry>).map(
				([action, [type]]) => [`${group}.${action}`, type],
			),
		),
	);

const byType = new Map<string, EventEntry>(
	Object.values(EVENTS).flatMap((actions) =>
		Object.values(actions as Record<string, EventEntry>).map(
			(entry) => [entry[0], entry] as const,
		),
	),
);

/** A delivery body: `{ type, timestamp, api_version, data }`. */
export type PolarWebhookPayload = {
	type: string;
	timestamp: string;
	api_version: string;
	// `unknown` because each event's data is checked by its own schema.
	data: Record<string, unknown>;
	// `unknown` because unknown keys are kept, as Polar may add fields.
	[key: string]: unknown;
};

// `unknown` because a delivery body is untrusted JSON until it is checked.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return Array.isArray(value) ? value.join(' ') : value;
}

/**
 * The event a body is, from the body alone: Hub retries and replays drop the
 * signature headers, so per-event routing can't depend on them. The body
 * must have Polar's shape (a known `type`, an `api_version`, a `data` object).
 */
// `unknown` because the body is untrusted JSON, narrowed field by field.
function eventOf(body: unknown): EventEntry | undefined {
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		return undefined;
	}
	const fields = body as Record<string, unknown>;
	if (
		typeof fields.type !== 'string' ||
		typeof fields.api_version !== 'string' ||
		typeof fields.data !== 'object' ||
		fields.data === null ||
		Array.isArray(fields.data)
	) {
		return undefined;
	}
	return byType.get(fields.type);
}

/** Whether a delivery is Polar's: a Standard Webhooks id header and a Polar body. */
export function matchPolarWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(header(request.headers, 'webhook-id')) &&
		eventOf(parseBody(request.body)) !== undefined
	);
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// `unknown` because the nested value is untrusted JSON.
function uuidAt(value: unknown, ...path: string[]): string | undefined {
	let current = value;
	for (const part of path) {
		if (typeof current !== 'object' || current === null) return undefined;
		current = (current as Record<string, unknown>)[part];
	}
	return typeof current === 'string' && UUID.test(current)
		? current
		: undefined;
}

/**
 * The tenant a delivery belongs to: the account whose stored
 * `organization_id` is the organization the delivery names. Member and
 * customer seat events name no organization, so they route only by the
 * webhook URL's `?tenantId=`.
 */
export function matchPolarTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const body = parseBody(request.body);
	const event = eventOf(body);
	if (!event) return null;
	const data = (body as { data: unknown }).data;
	const place = event[2];
	const organization =
		place === 'own'
			? uuidAt(data, 'organization_id')
			: place === 'customer'
				? uuidAt(data, 'customer', 'organization_id')
				: place === 'self'
					? uuidAt(data, 'id')
					: undefined;
	return organization
		? { linkType: 'organization_id', externalId: organization }
		: null;
}

/** How far a delivery's timestamp may be from this server's clock (Polar's SDKs use 5 minutes). */
export const POLAR_WEBHOOK_TOLERANCE_MS = 5 * 60_000;

const BASE64 =
	/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;

/**
 * The HMAC keys one `whsec_…` secret can sign with. Secrets made on or after
 * 8 September 2026 use Standard Webhooks (the base64 after `whsec_`); older
 * ones use Polar's original scheme (the UTF-8 bytes of the whole secret).
 * The dashboard says which applies; Polar's SDKs try both, and so does this.
 */
function keysOf(secret: string): Buffer[] {
	const keys: Buffer[] = [];
	const encoded = secret.startsWith('whsec_') ? secret.slice(6) : undefined;
	if (encoded && BASE64.test(encoded)) {
		keys.push(Buffer.from(encoded, 'base64'));
	}
	keys.push(Buffer.from(secret, 'utf8'));
	return keys;
}

/**
 * Checks a delivery's `webhook-signature` against each stored secret
 * (several, separated by commas or new lines, while one is being rotated).
 * A stored value is never split on spaces: each secret is compared whole (Y90).
 * The signed text is `{webhook-id}.{webhook-timestamp}.{raw body}`.
 */
export function verifyPolarSignature(
	request: WebhookRequest,
	secrets: string,
	now = Date.now(),
): boolean {
	const id = header(request.headers, 'webhook-id');
	const timestamp = header(request.headers, 'webhook-timestamp');
	const signatures = header(request.headers, 'webhook-signature');
	if (
		!id ||
		!timestamp ||
		!signatures ||
		!request.rawBody ||
		!/^\d{1,12}$/.test(timestamp)
	) {
		return false;
	}
	if (Math.abs(now - Number(timestamp) * 1000) > POLAR_WEBHOOK_TOLERANCE_MS) {
		return false;
	}
	const sent = signatures
		.split(/\s+/)
		.map((entry) => /^v1,([A-Za-z0-9+/]{43}=)$/.exec(entry)?.[1])
		.filter((value): value is string => value !== undefined)
		.map((value) => Buffer.from(value, 'base64'));
	if (sent.length === 0) return false;
	const signed = `${id}.${timestamp}.${request.rawBody}`;
	return secrets
		.split(/[,\r\n]+/)
		.map((secret) => secret.trim())
		.filter((secret) => secret.length > 0)
		.flatMap(keysOf)
		.some((key) => {
			const digest = createHmac('sha256', key).update(signed).digest();
			return sent.some(
				(signature) =>
					signature.length === digest.length &&
					timingSafeEqual(signature, digest),
			);
		});
}

const schemaCache = new Map<string, z.ZodType>();

/** A payload schema, built the first time a delivery or a schema listing reads it. */
function payloadSchema(name: string): z.ZodType {
	let schema = schemaCache.get(name);
	if (!schema) {
		schema = getPolarDefinitionSchema(name);
		schemaCache.set(name, schema);
	}
	return schema;
}

function webhookFor(
	entry: EventEntry,
): CorsairWebhook<PolarContext, PolarWebhookPayload, PolarWebhookPayload> {
	const [type, schemaName] = entry;
	return {
		match: (request) => eventOf(parseBody(request.body))?.[0] === type,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyPolarSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Polar webhook signature',
				};
			}
			const body = parseBody(request.rawBody ?? request.payload);
			const parsed = payloadSchema(schemaName).safeParse(body);
			if (!parsed.success || eventOf(parsed.data)?.[0] !== type) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Polar ${type} payload`,
				};
			}
			// A checkout's client secret and a Slack invite link stay out, as in API answers.
			return {
				success: true,
				data: withoutBearerFields(parsed.data, '') as PolarWebhookPayload,
			};
		},
	};
}

type PolarWebhooks = {
	[G in Group]: {
		[A in keyof Events[G]]: ReturnType<typeof webhookFor>;
	};
};

export const polarWebhooks = Object.fromEntries(
	Object.entries(EVENTS).map(([group, actions]) => [
		group,
		Object.fromEntries(
			Object.entries(actions as Record<string, EventEntry>).map(
				([action, entry]) => [action, webhookFor(entry)],
			),
		),
	]),
) as PolarWebhooks;

/**
 * Polar's description of an event (without its Discord and Slack note), and
 * for an event that names no organization, how it reaches a tenant.
 */
function describeEvent([type, schemaName, place]: EventEntry): string {
	const text = String(polarDefinitions[schemaName]?.description ?? '')
		.split('**Discord')[0]
		?.trim();
	const routing =
		place === 'none'
			? ' The delivery names no organization, so with several tenants it reaches the tenant named by the webhook URL (`?tenantId=`).'
			: '';
	return `${text || `Polar sends ${type}.`} Polar event \`${type}\`.${routing}`;
}

/** Schemas by path; `payload` and `response` are getters, built on first read. */
export const polarWebhookSchemas = Object.fromEntries(
	Object.entries(EVENTS).flatMap(([group, actions]) =>
		Object.entries(actions as Record<string, EventEntry>).map(
			([action, entry]) => [
				`${group}.${action}`,
				{
					description: describeEvent(entry),
					get payload() {
						return payloadSchema(entry[1]);
					},
					get response() {
						return payloadSchema(entry[1]);
					},
				},
			],
		),
	),
);

type Hooks = InternalPolarPlugin['webhookHooks'];

/** A `before` hook runs only for a delivery that passed the signature check. */
export function protectPolarWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries((actions ?? {}) as Record<string, unknown>).map(
					([action, hook]) => {
						const before = (
							hook as
								| {
										before?: (
											ctx: PolarContext,
											request: WebhookRequest<PolarWebhookPayload>,
										) => unknown;
								  }
								| undefined
						)?.before;
						if (!before) return [action, hook];
						return [
							action,
							{
								...(hook as object),
								before(
									ctx: PolarContext,
									request: WebhookRequest<PolarWebhookPayload>,
								) {
									if (
										request.hubVerified === true ||
										verifyPolarSignature(request, ctx.key)
									) {
										return before(ctx, request);
									}
									return { ctx, args: request, continue: true };
								},
							},
						];
					},
				),
			),
		]),
	) as Hooks;
}

const PATH_BY_TYPE = new Map(
	Object.entries(POLAR_WEBHOOK_EVENTS).map(([path, type]) => [type, path]),
);

/** How Hub checks Polar's Standard Webhooks deliveries against the secret it made for the connection. */
export const polarWebhookContract: PluginWebhookContract = {
	verify: (request, secret) =>
		verifyPolarSignature(
			{
				headers: request.headers,
				rawBody: request.rawBody,
				payload: undefined,
			},
			secret,
		),
	eventName(request) {
		const type = eventOf(parseBody(request.rawBody))?.[0];
		return type ? (PATH_BY_TYPE.get(type) ?? null) : null;
	},
	subscribe: subscribePolar,
	unsubscribe: unsubscribePolar,
};
