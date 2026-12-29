import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storedKey } from '../client';
import type { HailContext } from '../index';
import { asRecord, maskOutput } from '../privacy';

const envelope = z.looseObject({
	id: z.string().min(1),
	type: z.string().min(1),
	api_version: z.string().optional(),
	created_at: z.string().optional(),
	organization_id: z.string().min(1),
	data: z.looseObject({ id: z.string().optional() }),
});

export const hailEventTypes = [
	'email.received',
	'email.received.suppressed',
	'email.delivered',
	'email.delivery_delayed',
	'email.bounced',
	'email.complained',
	'email.opened',
	'email.clicked',
	'email.send_failed',
	'sms.received',
	'sms.delivered',
	'sms.undelivered',
	'sms.failed',
	'call.received',
	'call.answered',
	'call.completed',
	'call.failed',
	'call.busy',
	'call.no_answer',
	'call.transferred',
	'call.forwarded',
	'call.summarized',
] as const;
const payload = envelope.extend({ type: z.enum(hailEventTypes) });

function header(headers: RawWebhookRequest['headers'], name: string) {
	const matches = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (matches.length !== 1) return undefined;
	const value = matches[0]?.[1];
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

function parse(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

export function verifyHailSignature(
	rawBody: string,
	signature: string,
	secret: string,
) {
	// https://hail.so/docs/webhooks signs the timestamp, a period, and the exact request body.
	const match = /^t=(\d+),\s*v1=([a-f\d]{64})$/i.exec(signature);
	if (!match || !secret) return false;
	const mac = createHmac('sha256', secret)
		.update(`${match[1]}.`)
		.update(rawBody)
		.digest();
	return timingSafeEqual(mac, Buffer.from(match[2] ?? '', 'hex'));
}

export function matchHailTenant(request: RawWebhookRequest) {
	const { organization_id: externalId } = asRecord(parse(request.body));
	return typeof externalId === 'string' && externalId
		? { linkType: 'webhook_organization_id', externalId }
		: null;
}

export function matchHailWebhook(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, 'x-hail-signature') && matchHailTenant(request),
	);
}

function currentSignature(signature: string) {
	// Hail signs each delivery attempt with a fresh timestamp, including its delayed retries.
	const timestamp = /^t=(\d+),/.exec(signature)?.[1];
	return Boolean(
		timestamp && Math.abs(Date.now() / 1000 - Number(timestamp)) <= 300,
	);
}

function selectSecret(
	key: string,
	subscription: string,
	singleSubscription: string | undefined,
) {
	if (key.startsWith('{')) {
		const secrets = asRecord(parse(key));
		const value = Object.hasOwn(secrets, subscription)
			? secrets[subscription]
			: undefined;
		return typeof value === 'string' ? value : undefined;
	}
	return subscription === singleSubscription ? key : undefined;
}

const receive: CorsairWebhook<HailContext, unknown, z.infer<typeof payload>> = {
	match: ({ body }) => envelope.safeParse(parse(body)).success,
	handler: async (ctx, request) => {
		const raw =
			request.rawBody ??
			(typeof request.payload === 'string' ? request.payload : undefined);
		const event = envelope.safeParse(parse(raw ?? request.payload));
		if (!event.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Hail event payload',
			};
		const local =
			(ctx.tenantId ?? 'default') === 'default' ? ctx.options : undefined;
		const [savedOrganization, savedSubscription] = await Promise.all([
			storedKey(() => ctx.keys?.get_webhook_organization_id()),
			storedKey(() => ctx.keys?.get_webhook_subscription_id()),
		]);
		if (
			event.data.organization_id !==
			(savedOrganization ?? local?.webhookOrganizationId)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Hail organization is not linked to this connection',
			};
		}

		const subscription = header(request.headers, 'x-hail-subscription');
		const secret =
			subscription &&
			selectSecret(
				ctx.key || '',
				subscription,
				savedSubscription ?? local?.webhookSubscriptionId,
			);
		if (request.hubVerified !== true) {
			const signature = header(request.headers, 'x-hail-signature');
			if (
				!raw ||
				!signature ||
				!currentSignature(signature) ||
				!secret ||
				!verifyHailSignature(raw, signature, secret)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Hail webhook signature',
				};
			}
		}

		const scrubbed = maskOutput(event.data, secret || '', true);
		const checked = payload.safeParse(scrubbed);
		return checked.success
			? { success: true, data: checked.data }
			: { success: true };
	},
};

export const hailWebhooks = { events: { receive } };
export const hailWebhookSchemas = {
	'events.receive': {
		payload,
		description:
			'Receive signed Hail call, email and SMS events. Personal content and contact details are omitted.',
	},
};
