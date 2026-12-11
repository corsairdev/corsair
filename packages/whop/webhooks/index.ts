import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { WhopContext } from '../index';
import { cleanWhopOutput } from '../privacy';

const accountId = z.string().regex(/^biz_[A-Za-z0-9]+$/);
const credential = z.tuple([accountId, z.string().min(1)]);
const envelope = z.object({
	id: z.string().min(1),
	type: z.string(),
	api_version: z.literal('v1'),
	api_version_date: z.string().nullish(),
	timestamp: z.iso.datetime({ offset: true }),
	account_id: accountId.nullish(),
	company_id: accountId.nullish(),
	data: z.record(z.string(), z.json()),
	previous_attributes: z.record(z.string(), z.json()).optional(),
});
const routing = envelope
	.pick({ account_id: true, company_id: true })
	.refine(
		({ account_id, company_id }) =>
			!account_id || !company_id || account_id === company_id,
	);
function account(payload: unknown) {
	const r = routing.safeParse(payload);
	return r.success ? (r.data.account_id ?? r.data.company_id) : undefined;
}
function header(headers: RawWebhookRequest['headers'], expected: string) {
	const value = Object.entries(headers).find(
		([name]) => name.toLowerCase() === expected,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}
function signatureParts(headers: RawWebhookRequest['headers']) {
	const id = header(headers, 'webhook-id');
	const timestamp = header(headers, 'webhook-timestamp');
	const versions = header(headers, 'webhook-signature');
	if (
		!id ||
		!timestamp ||
		!/^\d{1,11}$/.test(timestamp) ||
		!versions ||
		versions.length > 8192
	)
		return;
	const signatures = versions
		.split(/\s+/)
		.filter((p) => /^v1,[A-Za-z0-9+/]{43}=$/.test(p))
		.map((p) => Buffer.from(p.slice(3), 'base64'));
	if (signatures.length) return { id, timestamp, signatures };
}
export function matchWhop(request: RawWebhookRequest) {
	return (
		account(request.body) !== undefined &&
		signatureParts(request.headers) !== undefined
	);
}
export function matchAccount(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const externalId = account(request.body);
	return externalId ? { linkType: 'whop_account_id', externalId } : null;
}
const unauthorized = {
	success: false,
	statusCode: 401,
	error: 'Invalid Whop webhook signature.',
} as const;

// The webhook dispatcher returns its parsed delivery as well as invoking the
// handler. Replace the mutable delivery object's fields with the scrubbed data
// after authentication so that both public entry points apply the same mask.
function sanitizeDelivery(delivery: unknown, sanitized: object) {
	if (
		delivery === null ||
		typeof delivery !== 'object' ||
		!Object.isExtensible(delivery)
	)
		return false;
	const prototype = Object.getPrototypeOf(delivery);
	if (prototype !== Object.prototype && prototype !== null) return false;
	const projected = Object.getOwnPropertyDescriptors(sanitized);
	const existing = Object.getOwnPropertyDescriptors(delivery);
	const locked = Object.entries(existing).filter(
		([, descriptor]) => !descriptor.configurable,
	);
	if (
		locked.some(
			([field, descriptor]) =>
				!('value' in descriptor) ||
				!Object.hasOwn(projected, field) ||
				!Object.is(descriptor.value, projected[field]?.value),
		)
	)
		return false;
	for (const [field] of locked) delete projected[field];
	for (const [field, descriptor] of Object.entries(existing))
		if (descriptor.configurable) Reflect.deleteProperty(delivery, field);
	Object.defineProperties(delivery, projected);
	return true;
}

export function event<const E extends string>(type: E) {
	const payload = envelope.extend({ type: z.literal(type) });
	const webhook: CorsairWebhook<
		WhopContext,
		unknown,
		z.output<typeof payload>
	> = {
		match: ({ body }) => payload.safeParse(body).success,
		handler: async (ctx, request) => {
			const stored = ctx.key
				? credential.safeParse(JSON.parse(ctx.key))
				: undefined;
			if (!stored?.success)
				return {
					success: false,
					statusCode: 200,
					error: 'Whop event did not match a connected account.',
				};
			const [accountKey, secret] = stored.data;
			let body = request.payload;
			if (!request.hubVerified) {
				const parts = signatureParts(request.headers);
				if (
					!request.rawBody ||
					!parts ||
					Math.abs(Date.now() / 1000 - Number(parts.timestamp)) > 300
				)
					return unauthorized;
				// Whop signs with the UTF-8 bytes of its complete ws_ secret.
				// https://docs.whop.com/developer/guides/webhooks#verify-without-an-sdk
				const expected = createHmac('sha256', secret)
					.update(`${parts.id}.${parts.timestamp}.${request.rawBody}`)
					.digest();
				if (!parts.signatures.some((sig) => timingSafeEqual(sig, expected)))
					return unauthorized;
				try {
					body = JSON.parse(request.rawBody);
				} catch {
					return {
						success: false,
						statusCode: 400,
						error: 'Invalid Whop webhook JSON.',
					};
				}
			}
			if (account(body) !== accountKey)
				return {
					success: false,
					statusCode: 200,
					error: 'Whop event did not match a connected account.',
				};
			const clean = payload.safeParse(cleanWhopOutput(body, [secret]));
			if (!clean.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Whop webhook payload.',
				};
			if (!sanitizeDelivery(request.payload, clean.data))
				return {
					success: false,
					statusCode: 400,
					error: 'Whop webhook requires a mutable JSON payload.',
				};
			return { success: true, data: clean.data };
		},
	};
	return { payload, webhook };
}
