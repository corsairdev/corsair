import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { FleetioContext } from '../index';
import { asRecord, maskOutput } from '../privacy';
import { FLEETIO_EVENTS } from './event-types';

const SIGNATURE = 'x-fleetio-webhook-signature';
const eventType = z.enum(FLEETIO_EVENTS);
const envelope = z.looseObject({
	id: z.number().int().positive(),
	event: eventType,
	timestamp: z.iso.datetime({ offset: true }),
	payload: z.looseObject({}),
});
const credentials = z.tuple([z.string().nullable(), z.string().min(1)]);

function record(body: unknown) {
	if (typeof body !== 'string') return asRecord(body);
	try {
		return asRecord(JSON.parse(body));
	} catch {
		return {};
	}
}

function signature(headers: RawWebhookRequest['headers']) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === SIGNATURE,
	)?.[1];
	return typeof value === 'string' && /^[0-9a-f]{64}$/i.test(value)
		? value
		: undefined;
}

function account(body: Record<string, unknown>) {
	const value = asRecord(body.payload).account_id ?? body.account_id;
	if (typeof value === 'number' && Number.isSafeInteger(value) && value > 0)
		return String(value);
	return typeof value === 'string' && /^[1-9][0-9]*$/.test(value)
		? value
		: undefined;
}

const received: CorsairWebhook<FleetioContext, unknown> = {
	match: (request) => eventType.safeParse(record(request.body).event).success,
	handler: async (ctx, request) => {
		const body = record(request.payload);
		if (!request.hubVerified) {
			const stored = ctx.key
				? credentials.safeParse(JSON.parse(ctx.key))
				: undefined;
			const [storedAccount, secret] = stored?.data ?? [];
			const fleetioId = account(body);
			const tenantId = request.query?.tenantId;
			const scoped =
				fleetioId && storedAccount
					? fleetioId === storedAccount
					: typeof tenantId === 'string' && tenantId === ctx.tenantId;
			const signed = signature(request.headers);
			if (
				!scoped ||
				!secret ||
				!signed ||
				!request.rawBody ||
				!timingSafeEqual(
					Buffer.from(signed, 'hex'),
					createHmac('sha256', secret).update(request.rawBody).digest(),
				)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Fleetio webhook signature or tenant',
				};
		}
		const { triggered_by: _sender, ...masked } = asRecord(
			maskOutput(body, true),
		);
		const parsed = envelope.safeParse(masked);
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Fleetio webhook payload',
			};
		return { success: true, data: parsed.data };
	},
};

export const fleetioWebhooks = { events: { received } };
export const fleetioWebhookSchemas = {
	'events.received': {
		description:
			'A signed Fleetio event about vehicles, equipment, service, inspections, inventory or contacts.',
		payload: envelope,
	},
};
export const matchFleetio = (request: RawWebhookRequest) =>
	signature(request.headers) !== undefined;
export function matchFleetioAccount(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const externalId = account(record(request.body));
	return externalId ? { linkType: 'account_id', externalId } : null;
}
