import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { sanitizeLumosResponse, tryGetStoredKey } from '../client';
import type { LumosContext } from '../index';

const siemPayload = z.object({
	event: z.object({
		event_hash: z.string().min(1),
		event_type: z.string().min(1),
		event_began_at: z.string().optional(),
		outcome: z.string().optional(),
		actor: z.object({ actor_type: z.string() }).nullish(),
		targets: z.array(z.object({ target_type: z.string() })).nullish(),
	}),
});

const routingHeader = 'x-lumos-siem-id';
const signatureHeader = 'x-lumos-webhook-signature';
const maxSkewMs = 300_000;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const values = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = values.length === 1 ? values[0]?.[1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

function routingId(headers: RawWebhookRequest['headers']) {
	const id = header(headers, routingHeader);
	return id && /^[A-Za-z0-9_-]{1,100}$/.test(id) ? id : undefined;
}

function parse(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

export function validLumosSignature(
	body: unknown,
	signature: string,
	secret: string,
	now = Date.now(),
): boolean {
	if (signature.length > 1024) return false;
	const [first, ...parts] = signature.split(',');
	const ms = /^ts=(\d{13})$/.exec(first ?? '')?.[1];
	if (!ms || Math.abs(now - Number(ms)) > maxSkewMs) return false;
	const matches = parts.filter((part) => part.startsWith('sig:v1='));
	if (
		!matches.length ||
		!parts.every((part) => /^sig:v\d+=[a-f0-9]{64}$/i.test(part))
	)
		return false;

	// Lumos's published validator uses compact JSON and Python's ASCII escaping.
	const json = JSON.stringify(parse(body));
	if (!json) return false;
	const compact = json.replace(
		/[\u007f-\uffff]/g,
		(character) =>
			'\\u' + character.charCodeAt(0).toString(16).padStart(4, '0'),
	);
	const digest = createHmac('sha256', secret)
		.update(ms + ':' + compact)
		.digest();
	return matches.every((part) =>
		timingSafeEqual(digest, Buffer.from(part.slice(7), 'hex')),
	);
}

export function matchLumosWebhook(request: RawWebhookRequest) {
	return (
		siemPayload.safeParse(parse(request.body)).success &&
		!!routingId(request.headers)
	);
}

export function matchLumosTenant(request: RawWebhookRequest) {
	const id = routingId(request.headers);
	return id ? { linkType: 'webhook_routing_id', externalId: id } : null;
}

type Payload = z.infer<typeof siemPayload>;
const activity: CorsairWebhook<LumosContext, unknown, Payload> = {
	match: (request) => siemPayload.safeParse(parse(request.body)).success,
	handler: async (ctx, request) => {
		const checked = siemPayload.safeParse(
			parse(request.rawBody ?? request.payload),
		);
		if (!checked.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Lumos SIEM payload',
			};
		const saved = await tryGetStoredKey(() =>
			ctx.keys?.get_webhook_routing_id?.(),
		);
		const expected =
			saved ||
			((ctx.tenantId ?? 'default') === 'default'
				? ctx.options.webhookRoutingId
				: undefined);
		const provided = routingId(request.headers);
		const signature = header(request.headers, signatureHeader);
		if (
			!request.hubVerified &&
			(!expected ||
				expected !== provided ||
				!ctx.key ||
				!signature ||
				!validLumosSignature(
					request.rawBody ?? request.payload,
					signature,
					ctx.key,
				))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Lumos webhook signature or routing ID',
			};
		}
		const data = siemPayload.parse(
			sanitizeLumosResponse(checked.data, ctx.key, { webhook: true }),
		);
		return { success: true, statusCode: 200, data };
	},
};

export const lumosWebhooks = { siem: { activity } };
export const lumosWebhookSchemas = {
	'siem.activity': {
		payload: siemPayload,
		description:
			'Signed SIEM activity metadata with the event identifier, type, timestamp, outcome, and actor and target types.',
	},
};
