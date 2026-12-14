import type { KeyObject } from 'node:crypto';
import { createPublicKey, verify } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	TokenResponse,
	WebhookTenantMatch,
} from 'corsair/core';
import { firstString, getHeader, readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { HighLevelContext } from './index';
import { webhookFields } from './webhook-fields';

// HighLevel's Webhook Integration Guide lists the current key and the scheduled replacement.
const cutover = Date.parse('2026-12-21T07:30:00Z');
const currentKey =
	'MCowBQYDK2VwAyEAi2HR1srL4o18O8BRa7gVJY7G7bupbN3H9AwJrHCDiOg=';
const replacementKey =
	'MCowBQYDK2VwAyEAzhX2Zu2n99HuGVhwjXS13e9gkypdaI/p6YN8XLpFLOY=';

function publicKey(encoded: string): KeyObject {
	return createPublicKey({
		key: Buffer.from(encoded, 'base64'),
		format: 'der',
		type: 'spki',
	});
}

const legacy = publicKey(currentKey);
const replacement = publicKey(replacementKey);

export function verifyHighLevelSignature(
	rawBody: string,
	signature: string,
	keys: readonly KeyObject[] = Date.now() < cutover
		? [replacement, legacy]
		: [replacement],
): boolean {
	if (!/^[A-Za-z0-9+/]{86}==$/.test(signature)) return false;
	const bytes = Buffer.from(signature, 'base64');
	return keys.some((key) =>
		verify(null, Buffer.from(rawBody, 'utf8'), key, bytes),
	);
}

function tenantFor(payload: {
	locationId?: unknown;
	companyId?: unknown;
}): WebhookTenantMatch | null {
	const location = firstString([payload.locationId]);
	if (location) return { linkType: 'location_id', externalId: location };
	const company = firstString([payload.companyId]);
	return company ? { linkType: 'company_id', externalId: company } : null;
}

export function matchHighLevelTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	return tenantFor(readBodyRecord(request) ?? {});
}

export function highLevelOAuthTenant(
	tokens: TokenResponse,
): WebhookTenantMatch | null {
	return tenantFor({
		locationId: tokens.locationId,
		companyId: tokens.companyId,
	});
}

function field(type: string) {
	switch (type) {
		case 'string':
			return z.string();
		case 'boolean':
			return z.boolean();
		case 'number':
			return z.number();
		case 'array':
			return z.array(z.unknown());
		case 'object':
			return z.record(z.string(), z.unknown());
		default:
			return z.unknown();
	}
}

type Event = keyof typeof webhookFields;

function schemaFor<E extends Event>(event: E) {
	return z.lazy(() =>
		z
			.object({
				...Object.fromEntries(
					Object.entries(webhookFields[event]).map(([name, type]) => [
						name,
						field(type).nullish(),
					]),
				),
				type: z.literal(event),
			})
			.passthrough(),
	);
}

type Payload<E extends Event> = z.output<ReturnType<typeof schemaFor<E>>>;

function eventHandler<E extends Event>(
	event: E,
	schema: ReturnType<typeof schemaFor<E>>,
): CorsairWebhook<HighLevelContext, Payload<E>, Payload<E>> {
	return {
		match: (request) => readBodyRecord(request)?.type === event,
		handler: async (_ctx, request) => {
			const signature = getHeader(request.headers, 'x-ghl-signature');
			if (
				!request.hubVerified &&
				(!signature ||
					!request.rawBody ||
					!verifyHighLevelSignature(request.rawBody, signature))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid HighLevel webhook signature',
				};
			}
			let payload: unknown = request.payload;
			if (request.rawBody !== undefined) {
				try {
					payload = JSON.parse(request.rawBody);
				} catch {
					return {
						success: false,
						statusCode: 400,
						error: 'Invalid HighLevel webhook JSON',
					};
				}
			}
			const parsed = schema.safeParse(payload);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid HighLevel webhook field ${parsed.error.issues[0]?.path.join('.') || 'payload'}`,
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}

const events = Object.keys(webhookFields) as Event[];
export const highLevelWebhooks = Object.fromEntries(
	events.map((event) => {
		const schema = schemaFor(event);
		return [event, eventHandler(event, schema)];
	}),
) as { [E in Event]: CorsairWebhook<HighLevelContext, Payload<E>, Payload<E>> };

export const highLevelWebhookSchemas = Object.fromEntries(
	events.map((event) => [
		event,
		{ description: `HighLevel ${event} delivery.`, payload: schemaFor(event) },
	]),
) as {
	[E in Event]: {
		description: string;
		payload: ReturnType<typeof schemaFor<E>>;
	};
};
