import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import type { z } from 'zod';
import { withoutSecretFields } from '../client';
import { getCommercelayerDefinitionSchema } from '../endpoints/openapi-schema';
import type {
	CommercelayerContext,
	InternalCommercelayerPlugin,
} from '../index';
import { COMMERCELAYER_WEBHOOK_RESOURCES } from './events';

type Resources = typeof COMMERCELAYER_WEBHOOK_RESOURCES;
type ResourceType = keyof Resources;
type Resource = Resources[ResourceType];

/**
 * The resource type each webhook receives, by its Corsair path
 * (`orders.event` receives `orders`, whichever topic fired it).
 */
export const COMMERCELAYER_WEBHOOK_EVENTS: Readonly<Record<string, string>> =
	Object.fromEntries(
		Object.entries(COMMERCELAYER_WEBHOOK_RESOURCES).map(([type, resource]) => [
			`${resource.group}.event`,
			type,
		]),
	);

/**
 * A delivery: the resource as a Core API answer returns it (`data`, with
 * `included` for the webhook's `include_resources`), plus `topic`
 * (`orders.place`) from the `X-CommerceLayer-Topic` header when it came.
 */
export type CommercelayerWebhookPayload = {
	data: {
		id: string;
		type: string;
		// `unknown` because each resource's attributes are checked by its own schema.
		attributes?: Record<string, unknown>;
		// `unknown` because unknown keys are kept, as Commerce Layer may add fields.
		[key: string]: unknown;
	};
	// `unknown` because included resources are any of Commerce Layer's types.
	included?: unknown[];
	topic?: string;
	// `unknown` because unknown keys are kept, as Commerce Layer may add fields.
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
 * The resource type a body is, from the body alone: Hub retries and replays
 * drop the signature header, so routing can't depend on it. The body must
 * have Commerce Layer's shape (`data` with an `id` and a type that has
 * webhook topics).
 */
// `unknown` because the body is untrusted JSON, narrowed field by field.
function typeOf(body: unknown): ResourceType | undefined {
	if (typeof body !== 'object' || body === null || Array.isArray(body)) {
		return undefined;
	}
	const data = (body as { data?: unknown }).data;
	if (typeof data !== 'object' || data === null || Array.isArray(data)) {
		return undefined;
	}
	const fields = data as Record<string, unknown>;
	if (typeof fields.id !== 'string' || typeof fields.type !== 'string') {
		return undefined;
	}
	return Object.hasOwn(COMMERCELAYER_WEBHOOK_RESOURCES, fields.type)
		? (fields.type as ResourceType)
		: undefined;
}

/** Whether a delivery is Commerce Layer's: its signature header and a Commerce Layer resource. */
export function matchCommercelayerWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(header(request.headers, 'x-commercelayer-signature')) &&
		typeOf(parseBody(request.body)) !== undefined
	);
}

/**
 * The tenant a delivery belongs to: the account whose stored
 * `organization_id` is the organization the resource names
 * (`data.meta.organization_id`).
 */
export function matchCommercelayerTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const body = parseBody(request.body);
	if (!typeOf(body)) return null;
	const meta = (body as { data: { meta?: unknown } }).data.meta;
	const organization =
		typeof meta === 'object' && meta !== null
			? (meta as Record<string, unknown>).organization_id
			: undefined;
	return typeof organization === 'string' &&
		/^[A-Za-z0-9_-]{1,64}$/.test(organization)
		? { linkType: 'organization_id', externalId: organization }
		: null;
}

/**
 * Checks a delivery's `X-CommerceLayer-Signature` (the base64 HMAC-SHA256 of
 * the raw body, keyed with the webhook's shared secret) against each stored
 * secret: several, separated by commas or new lines, one per webhook or while
 * one is replaced. A stored value is never split on spaces: each secret is
 * compared whole (Y90).
 */
export function verifyCommercelayerSignature(
	request: WebhookRequest,
	secrets: string,
): boolean {
	const signature = header(
		request.headers,
		'x-commercelayer-signature',
	)?.trim();
	if (
		!signature ||
		!request.rawBody ||
		!/^[A-Za-z0-9+/]{43}=$/.test(signature)
	) {
		return false;
	}
	const sent = Buffer.from(signature, 'base64');
	return secrets
		.split(/[,\r\n]+/)
		.map((secret) => secret.trim())
		.filter((secret) => secret.length > 0)
		.some((secret) => {
			const digest = createHmac('sha256', secret)
				.update(request.rawBody ?? '')
				.digest();
			return sent.length === digest.length && timingSafeEqual(sent, digest);
		});
}

/** A topic as Commerce Layer writes it: `orders.place`, `shipments.ready_to_ship`. */
const TOPIC = /^[a-z_]{1,64}\.[a-z_]{1,64}$/;

const schemaCache = new Map<string, z.ZodType>();

/** A payload schema, built the first time a delivery or a schema listing reads it. */
function payloadSchema(name: string): z.ZodType {
	let schema = schemaCache.get(name);
	if (!schema) {
		schema = getCommercelayerDefinitionSchema(name);
		schemaCache.set(name, schema);
	}
	return schema;
}

function webhookFor(
	type: ResourceType,
	resource: Resource,
): CorsairWebhook<
	CommercelayerContext,
	CommercelayerWebhookPayload,
	CommercelayerWebhookPayload
> {
	return {
		match: (request) => typeOf(parseBody(request.body)) === type,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyCommercelayerSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Commerce Layer webhook signature',
				};
			}
			const body = parseBody(request.rawBody ?? request.payload);
			const parsed = payloadSchema(resource.schema).safeParse(body);
			if (!parsed.success || typeOf(parsed.data) !== type) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid Commerce Layer ${type} payload`,
				};
			}
			const topic = header(request.headers, 'x-commercelayer-topic')?.trim();
			// Shared secrets, payment secrets and storage links stay out, as in API answers.
			const data = withoutSecretFields(
				parsed.data,
			) as CommercelayerWebhookPayload;
			return {
				success: true,
				data: topic && TOPIC.test(topic) ? { ...data, topic } : data,
			};
		},
	};
}

type CommercelayerWebhooks = {
	[T in ResourceType as Resources[T]['group']]: {
		event: ReturnType<typeof webhookFor>;
	};
};

export const commercelayerWebhooks = Object.fromEntries(
	Object.entries(COMMERCELAYER_WEBHOOK_RESOURCES).map(([type, resource]) => [
		resource.group,
		{ event: webhookFor(type as ResourceType, resource) },
	]),
) as CommercelayerWebhooks;

/** What fires a webhook: its topics, as Commerce Layer's webhook table describes them. */
function describeResource(type: string, resource: Resource): string {
	const topics = Object.entries(resource.topics as Record<string, string>)
		.map(
			([event, trigger]) =>
				`\`${type}.${event}\` (${trigger.replace(/\.$/, '')})`,
		)
		.join('; ');
	return `Commerce Layer sends the ${type.replace(/_/g, ' ')} resource on each of its webhook topics: ${topics}. The topic comes back as \`topic\` when the delivery carries its header.`;
}

/** Schemas by path; `payload` and `response` are getters, built on first read. */
export const commercelayerWebhookSchemas = Object.fromEntries(
	Object.entries(COMMERCELAYER_WEBHOOK_RESOURCES).map(([type, resource]) => [
		`${resource.group}.event`,
		{
			description: describeResource(type, resource),
			get payload() {
				return payloadSchema(resource.schema);
			},
			get response() {
				return payloadSchema(resource.schema);
			},
		},
	]),
);

type Hooks = InternalCommercelayerPlugin['webhookHooks'];

/** A `before` hook runs only for a delivery that passed the signature check. */
export function protectCommercelayerWebhookHooks(hooks: Hooks): Hooks {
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
											ctx: CommercelayerContext,
											request: WebhookRequest<CommercelayerWebhookPayload>,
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
									ctx: CommercelayerContext,
									request: WebhookRequest<CommercelayerWebhookPayload>,
								) {
									if (
										request.hubVerified === true ||
										verifyCommercelayerSignature(request, ctx.key)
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
