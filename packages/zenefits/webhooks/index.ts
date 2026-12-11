import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storedKey } from '../client';
import type { ZenefitsContext } from '../index';
import { asRecord, maskOutput } from '../privacy';
import { eventTypes } from './event-types';

const rawEnvelope = z.looseObject({
	object: z.literal('/meta/event'),
	type: z.string().min(1),
	data: z.looseObject({}),
});
const payload = rawEnvelope.extend({ type: z.enum(eventTypes) });

function parse(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

function companyId(value: unknown): string | undefined {
	const company = asRecord(value);
	const id = company.id;
	if (typeof id === 'string' && /^\d+$/.test(id)) return id;
	if (typeof id === 'number' && Number.isSafeInteger(id) && id >= 0)
		return String(id);
	if (typeof company.url !== 'string') return undefined;
	return /^https:\/\/api\.(?:trinet|zenefits)\.com\/core\/companies\/(\d+)\/?$/.exec(
		company.url,
	)?.[1];
}

function companyFor(value: unknown) {
	const data = asRecord(asRecord(value).data);
	if (data.object === '/core/companies') return companyId(data);
	const person = asRecord(data.person);
	const subscription = asRecord(data.person_subscription);
	const install = asRecord(
		data.company_install ?? subscription.company_install,
	);
	const listed = [data.company, person.company, install.company]
		.map(companyId)
		.filter(Boolean);
	const unique = [...new Set(listed)];
	return unique.length === 1 ? unique[0] : undefined;
}

function signature(headers: RawWebhookRequest['headers']) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === 'signature',
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string'
		? value
		: value?.length === 1
			? value[0]
			: undefined;
}

/** TriNet signs the raw body with HMAC-SHA256, encoded as hexadecimal. */
export function verifyZenefitsSignature(
	raw: string,
	digest: string,
	secret: string,
) {
	if (!secret || !/^[0-9a-f]{64}$/i.test(digest)) return false;
	const expected = createHmac('sha256', secret).update(raw).digest();
	return timingSafeEqual(expected, Buffer.from(digest, 'hex'));
}

export function matchZenefitsWebhook(request: RawWebhookRequest) {
	return (
		Boolean(signature(request.headers)) &&
		rawEnvelope.safeParse(parse(request.body)).success
	);
}

export function matchZenefitsCompany(request: RawWebhookRequest) {
	const externalId = companyFor(parse(request.body));
	return externalId ? { linkType: 'company_id', externalId } : null;
}

const receive: CorsairWebhook<
	ZenefitsContext,
	unknown,
	z.output<typeof payload>
> = {
	match: (request) => rawEnvelope.safeParse(parse(request.body)).success,
	handler: async (ctx, request) => {
		const raw =
			request.rawBody ??
			(typeof request.payload === 'string' ? request.payload : undefined);
		const parsed = rawEnvelope.safeParse(parse(raw ?? request.payload));
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid TriNet event payload',
			};
		if (request.hubVerified !== true) {
			const digest = signature(request.headers);
			if (!raw || !digest || !verifyZenefitsSignature(raw, digest, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid TriNet webhook signature',
				};
			}
		}
		const savedCompany = await storedKey(() => ctx.keys?.get_company_id());
		const tenantCompany =
			savedCompany ??
			((ctx.tenantId ?? 'default') === 'default'
				? ctx.options.companyId
				: undefined);
		if (!tenantCompany || companyFor(parsed.data) !== tenantCompany) {
			return {
				success: false,
				statusCode: 200,
				error: 'TriNet event company is not linked to this tenant',
			};
		}
		const sanitized = payload.safeParse(maskOutput(parsed.data, ctx.key, true));
		if (!sanitized.success)
			return {
				success: false,
				statusCode: 200,
				error: 'Unhandled TriNet event type',
			};
		return { success: true, data: sanitized.data };
	},
};

export const zenefitsWebhooks = { events: { receive } };
export const zenefitsWebhookSchemas = {
	'events.receive': {
		description:
			'Receive TriNet HR Platform company, people, employment, time off, and application lifecycle events.',
		payload,
	},
};
