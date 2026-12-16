import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { ThrivecartContext } from '../index';
import { maskThrivecartOutput } from '../privacy';

const accountSlug = z
	.string()
	.min(1)
	.regex(/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/);
const config = z.object({ account: accountSlug, secret: z.string().min(1) });
const payload = z.looseObject({
	event: z.string().min(1),
	thrivecart_account: accountSlug,
	webhook_id: z.union([z.string(), z.number()]).optional(),
	event_id: z.union([z.string(), z.number()]).optional(),
});
type Event = z.infer<typeof payload>;

export function matchThrivecart(request: RawWebhookRequest) {
	const body = readBodyRecord(request);
	return (
		payload.safeParse(body).success &&
		typeof body?.thrivecart_secret === 'string'
	);
}

export function matchThrivecartTenant(request: RawWebhookRequest) {
	const parsed = accountSlug.safeParse(
		readBodyRecord(request)?.thrivecart_account,
	);
	return parsed.success
		? { linkType: 'account_slug', externalId: parsed.data }
		: null;
}

function readConfig(key: string | undefined) {
	try {
		return config.parse(JSON.parse(key ?? '{}'));
	} catch {
		return undefined;
	}
}

function digest(value: string) {
	return createHash('sha256').update(value).digest();
}

const personalField =
	/^(?:customer|passthrough|first[-_]?name|last[-_]?name|full[-_]?name|email(?:[-_]?address)?|phone(?:[-_]?number)?|(?:billing|shipping)?[-_]?address|ip[-_]?address)$/i;

function withoutCustomerDetails(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(withoutCustomerDetails);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !personalField.test(name))
			.map(([name, child]) => [name, withoutCustomerDetails(child)]),
	);
}

function events(
	names: readonly string[],
): CorsairWebhook<ThrivecartContext, Event, Event> {
	const supported = new Set(names);
	return {
		match: (request) => {
			const parsed = payload.safeParse(readBodyRecord(request));
			return parsed.success && supported.has(parsed.data.event);
		},
		handler: async (ctx, request) => {
			const parsed = payload.safeParse(request.payload);
			if (!parsed.success || !supported.has(parsed.data.event)) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid ThriveCart event',
				};
			}
			if (!request.hubVerified) {
				const credentials = readConfig(ctx.key);
				const secret = parsed.data.thrivecart_secret;
				if (
					!credentials ||
					credentials.account !== parsed.data.thrivecart_account ||
					typeof secret !== 'string' ||
					!secret ||
					!timingSafeEqual(digest(credentials.secret), digest(secret))
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid ThriveCart webhook account or secret',
					};
				}
			}
			return {
				success: true,
				data: payload.parse(
					withoutCustomerDetails(maskThrivecartOutput(parsed.data)),
				),
			};
		},
	};
}

export const thrivecartWebhooks = {
	orders: {
		changed: events([
			'order.success',
			'order.refund',
			'order_created',
			'order_payment_product',
			'order_payment_bump',
			'order_payment_upsell',
			'order_payment_downsell',
			'order_payment_declined_product',
			'order_refund',
			'order_refund_product',
			'order_refund_bump',
			'order_refund_upsell',
			'order_refund_downsell',
		]),
	},
	subscriptions: {
		changed: events([
			'order.subscription_payment',
			'order.subscription_cancelled',
			'order.subscription_paused',
			'order.subscription_resumed',
			'order.rebill_failed',
			'order_rebill',
			'order_rebill_failed',
			'order_rebill_completed',
			'order_rebill_cancelled',
			'subscription_paused',
			'subscription_resumed',
		]),
	},
	carts: { abandoned: events(['cart.abandoned', 'cart_abandoned']) },
	affiliates: {
		changed: events([
			'affiliate.commission_earned',
			'affiliate.commission_payout',
			'affiliate.commission_refund',
			'affiliate_created',
			'affiliate_approved',
			'affiliate_rejected',
			'affiliate_commission_earned',
			'affiliate_commission_payout',
			'affiliate_commission_refund',
		]),
	},
};

export const thrivecartWebhookSchemas = {
	'orders.changed': { response: payload },
	'subscriptions.changed': { response: payload },
	'carts.abandoned': { response: payload },
	'affiliates.changed': { response: payload },
};

type FormRecord = { [key: string]: string | FormRecord };
const reserved = new Set(['__proto__', 'prototype', 'constructor']);

/** Decode a ThriveCart form body for the JSON/object-based processWebhook entry point. */
export function parseThrivecartWebhookForm(
	raw: string | URLSearchParams,
): FormRecord {
	if (typeof raw === 'string' && raw.length > 1_000_000)
		throw new Error('ThriveCart webhook form too large');
	const result: FormRecord = {};
	let size = 0;
	for (const [field, value] of new URLSearchParams(raw)) {
		size += field.length + value.length;
		if (
			size > 1_000_000 ||
			field.length > 300 ||
			!/^[\w.-]+(?:\[[\w.-]+\]){0,9}$/.test(field)
		) {
			throw new Error('Invalid ThriveCart webhook form field');
		}
		const parts = field.split(/[\[\]]+/).filter(Boolean);
		if (parts.some((part) => reserved.has(part)))
			throw new Error('Invalid ThriveCart webhook form field');
		let cursor = result;
		for (const segment of parts.slice(0, -1)) {
			const current = Object.hasOwn(cursor, segment)
				? cursor[segment]
				: undefined;
			if (typeof current === 'string')
				throw new Error('Ambiguous ThriveCart webhook form field');
			cursor = current ?? (cursor[segment] = {});
		}
		const leaf = parts.at(-1);
		if (!leaf || Object.hasOwn(cursor, leaf))
			throw new Error('Duplicate ThriveCart webhook form field');
		cursor[leaf] = value;
	}
	return result;
}
