import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { PinataContext } from '../index';

const events = [
	'ipfs.private.file_added',
	'ipfs.private.file_deleted',
	'ipfs.private.file_updated',
	'ipfs.public.car_import_failed',
	'ipfs.public.car_import_succeeded',
	'ipfs.public.file_added',
	'ipfs.public.file_deleted',
	'ipfs.public.file_updated',
	'ipfs.public.pin_by_cid_added',
	'ipfs.public.pin_by_cid_failed',
	'ipfs.public.pin_by_cid_succeeded',
] as const;
type EventName = (typeof events)[number];

const envelope = z.looseObject({
	event_type: z.enum(events).optional(),
	event: z.enum(events).optional(),
	workspace_id: z.string().min(1),
	timestamp: z.string().nullish(),
	data: z.looseObject({}).nullish(),
});
export type PinataWebhookPayload = z.infer<typeof envelope>;

function eventName(payload: PinataWebhookPayload): EventName | undefined {
	if (
		payload.event &&
		payload.event_type &&
		payload.event !== payload.event_type
	)
		return undefined;
	return payload.event_type ?? payload.event;
}

function parse(body: unknown): PinataWebhookPayload | undefined {
	try {
		const payload = envelope.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		).data;
		return payload && eventName(payload) ? payload : undefined;
	} catch {
		return undefined;
	}
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const hits = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (hits.length !== 1) return undefined;
	const value = hits[0]?.[1];
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

function signatureHeaders(headers: RawWebhookRequest['headers']) {
	for (const prefix of ['webhook', 'svix']) {
		const id = header(headers, `${prefix}-id`);
		const timestamp = header(headers, `${prefix}-timestamp`);
		const signature = header(headers, `${prefix}-signature`);
		if (id && timestamp && signature) return { id, timestamp, signature };
	}
	return undefined;
}

export function verifyPinataSignature(
	request: WebhookRequest<unknown>,
	secret: string,
	now = Date.now(),
): boolean {
	const signed = signatureHeaders(request.headers);
	if (!signed || !request.rawBody || !secret.startsWith('whsec_')) return false;
	if (
		!/^\d{1,12}$/.test(signed.timestamp) ||
		Math.abs(now - Number(signed.timestamp) * 1000) > 300_000
	) {
		return false;
	}
	const encoded = secret.slice(6);
	if (!/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return false;
	const key = Buffer.from(encoded, 'base64');
	if (key.length === 0) return false;
	const expected = createHmac('sha256', key)
		.update(`${signed.id}.${signed.timestamp}.${request.rawBody}`)
		.digest();
	return signed.signature.split(/\s+/).some((value) => {
		const match = /^v1,([A-Za-z0-9+/]+={0,2})$/.exec(value);
		if (!match?.[1]) return false;
		const received = Buffer.from(match[1], 'base64');
		return (
			received.length === expected.length && timingSafeEqual(received, expected)
		);
	});
}

export function matchPinataWebhook(request: RawWebhookRequest): boolean {
	return Boolean(signatureHeaders(request.headers) && parse(request.body));
}

export function matchPinataTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!signatureHeaders(request.headers)) return null;
	const event = parse(request.body);
	return event
		? { linkType: 'workspace_id', externalId: event.workspace_id }
		: null;
}

function webhook(
	name: EventName,
): CorsairWebhook<PinataContext, PinataWebhookPayload, PinataWebhookPayload> {
	return {
		match: (request) => {
			const event = parse(request.body);
			return Boolean(event && eventName(event) === name);
		},
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyPinataSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Pinata signature',
				};
			}
			const event = parse(request.rawBody ?? request.payload);
			if (!event || eventName(event) !== name) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Pinata event',
				};
			}
			return { success: true, data: event };
		},
	};
}

export const pinataWebhooksNested = {
	privateFiles: {
		added: webhook('ipfs.private.file_added'),
		deleted: webhook('ipfs.private.file_deleted'),
		updated: webhook('ipfs.private.file_updated'),
	},
	publicFiles: {
		added: webhook('ipfs.public.file_added'),
		deleted: webhook('ipfs.public.file_deleted'),
		updated: webhook('ipfs.public.file_updated'),
	},
	carImports: {
		failed: webhook('ipfs.public.car_import_failed'),
		succeeded: webhook('ipfs.public.car_import_succeeded'),
	},
	pins: {
		added: webhook('ipfs.public.pin_by_cid_added'),
		failed: webhook('ipfs.public.pin_by_cid_failed'),
		succeeded: webhook('ipfs.public.pin_by_cid_succeeded'),
	},
};

function webhookSchema(name: EventName, description: string) {
	const shape = name.startsWith('ipfs.public.car_import_')
		? envelope.extend({ event: z.literal(name) })
		: envelope.extend({ event_type: z.literal(name) });
	return { description, payload: shape, response: shape };
}

export const pinataWebhookSchemas = {
	'privateFiles.added': webhookSchema(
		'ipfs.private.file_added',
		'A private file was added',
	),
	'privateFiles.deleted': webhookSchema(
		'ipfs.private.file_deleted',
		'A private file was deleted',
	),
	'privateFiles.updated': webhookSchema(
		'ipfs.private.file_updated',
		'A private file was updated',
	),
	'publicFiles.added': webhookSchema(
		'ipfs.public.file_added',
		'A public file was added',
	),
	'publicFiles.deleted': webhookSchema(
		'ipfs.public.file_deleted',
		'A public file was deleted',
	),
	'publicFiles.updated': webhookSchema(
		'ipfs.public.file_updated',
		'A public file was updated',
	),
	'carImports.failed': webhookSchema(
		'ipfs.public.car_import_failed',
		'A CAR import failed',
	),
	'carImports.succeeded': webhookSchema(
		'ipfs.public.car_import_succeeded',
		'A CAR import succeeded',
	),
	'pins.added': webhookSchema(
		'ipfs.public.pin_by_cid_added',
		'A pin-by-CID job was queued',
	),
	'pins.failed': webhookSchema(
		'ipfs.public.pin_by_cid_failed',
		'A pin-by-CID job failed',
	),
	'pins.succeeded': webhookSchema(
		'ipfs.public.pin_by_cid_succeeded',
		'A pin-by-CID job succeeded',
	),
};
