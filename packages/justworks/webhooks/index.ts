import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { JustworksContext } from '../index';
import { asRecord, maskOutput } from '../privacy';

const eventTypes = z.enum([
	'department.created',
	'department.updated',
	'department.deleted',
	'member.profile.created',
	'member.profile.updated',
	'member.employment_state.termination_canceled',
	'member.employment_state.termination_scheduled',
]);
const envelope = z.looseObject({
	id: z.string().regex(/^whd_[0-9a-hjkmnp-tv-z]{26}$/i),
	event_type: eventTypes,
	event_created_at: z.iso.datetime({ offset: true }),
	event_delivered_at: z.iso.datetime({ offset: true }),
	data: z.looseObject({}),
});
const credentials = z.tuple([
	z.string().nullable(),
	z.string().min(1),
	z.string().nullable(),
]);
const SIGNATURE = 'x-justworks-webhook-signature';
const TIMESTAMP = 'x-justworks-webhook-signature-timestamp';

function readHeader(headers: RawWebhookRequest['headers'], name: string) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' && value ? value : undefined;
}

function record(value: unknown) {
	if (typeof value !== 'string') return asRecord(value);
	try {
		return asRecord(JSON.parse(value));
	} catch {
		return {};
	}
}

function verifies(
	raw: string,
	timestamp: string,
	header: string,
	secrets: readonly string[],
) {
	const signatures = header.split(',').map((value) => value.trim());
	if (signatures.length > 8) return false;
	const digests = signatures
		.filter((value) => /^[a-f0-9]{64}$/i.test(value))
		.map((value) => Buffer.from(value, 'hex'));
	let valid = false;
	for (const secret of secrets) {
		const expected = createHmac('sha256', secret)
			.update(`${timestamp}.${raw}`)
			.digest();
		for (const digest of digests)
			valid = timingSafeEqual(expected, digest) || valid;
	}
	return valid;
}

const received: CorsairWebhook<JustworksContext, unknown> = {
	match: (request) =>
		eventTypes.safeParse(record(request.body).event_type).success,
	handler: async (ctx, request) => {
		if (!request.hubVerified) {
			const saved = ctx.key
				? credentials.safeParse(JSON.parse(ctx.key))
				: undefined;
			const [company, primary, previous] = saved?.data ?? [];
			const data = asRecord(record(request.payload).data);
			const eventCompany = data.company_id ?? asRecord(data.member).company_id;
			const signature = readHeader(request.headers, SIGNATURE);
			const timestamp = readHeader(request.headers, TIMESTAMP);
			if (
				request.query?.tenantId !== ctx.tenantId ||
				!request.query?.tenantId ||
				(company && eventCompany && company !== eventCompany) ||
				!signature ||
				!timestamp ||
				!primary ||
				!request.rawBody ||
				!verifies(
					request.rawBody,
					timestamp,
					signature,
					previous ? [primary, previous] : [primary],
				)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Justworks webhook signature or tenant',
				};
		}
		const masked = asRecord(maskOutput(record(request.payload), true));
		const member = asRecord(asRecord(masked.data).member);
		Reflect.deleteProperty(member, 'name');
		Reflect.deleteProperty(member, 'addresses');
		const parsed = envelope.safeParse(masked);
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Justworks webhook payload',
			};
		return { success: true, data: parsed.data };
	},
};
export const justworksWebhooks = { events: { received } };
export const justworksWebhookSchemas = {
	'events.received': {
		description:
			'A signed Justworks member, employment state or department delivery. The delivery ID remains stable across retries.',
		payload: envelope,
	},
};
export const matchJustworks = (request: RawWebhookRequest) =>
	readHeader(request.headers, SIGNATURE) !== undefined;
