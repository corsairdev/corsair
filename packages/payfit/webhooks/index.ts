import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { PayfitContext } from '../index';
import { asRecord, maskOutput } from '../privacy';

const dataSchema = z.looseObject({
	companyId: z.string().min(1),
	effectiveDate: z.iso.datetime({ offset: true }),
});
const activated = z.looseObject({
	type: z.literal('integration.activated'),
	data: dataSchema,
});
const deactivated = z.looseObject({
	type: z.literal('integration.deactivated'),
	data: dataSchema,
});
const payroll = z.looseObject({
	type: z.literal('payroll.run'),
	data: dataSchema.extend({ payrollMonth: z.string().regex(/^\d{6}$/) }),
});
const schemas = {
	'integration.activated': activated,
	'integration.deactivated': deactivated,
	'payroll.run': payroll,
};
type EventType = keyof typeof schemas;

function bodyFields(body: unknown) {
	if (typeof body !== 'string') return asRecord(body);
	try {
		return asRecord(JSON.parse(body));
	} catch {
		return {};
	}
}

function header(headers: RawWebhookRequest['headers'], name: string) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

const storedKeySchema = z.tuple([z.string().min(1), z.string().min(1)]);

/** The PayFit dashboard uses Svix. Verify the raw body, message id and timestamp. */
export function verifyPayfitSignature(
	request: WebhookRequest,
	secret: string,
	now = Date.now(),
) {
	const id = header(request.headers, 'svix-id');
	const timestamp = header(request.headers, 'svix-timestamp');
	const signature = header(request.headers, 'svix-signature');
	if (
		!id ||
		!timestamp ||
		!signature ||
		!request.rawBody ||
		!secret.startsWith('whsec_')
	)
		return false;
	if (
		!/^\d{1,12}$/.test(timestamp) ||
		Math.abs(now - Number(timestamp) * 1_000) > 300_000
	)
		return false;
	const encoded = secret.slice(6);
	if (!/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return false;
	const key = Buffer.from(encoded, 'base64');
	if (!key.length) return false;
	const mac = createHmac('sha256', key)
		.update(`${id}.${timestamp}.${request.rawBody}`)
		.digest();
	return signature.split(/\s+/).some((entry) => {
		const match = /^v1,([A-Za-z0-9+/]+={0,2})$/.exec(entry);
		if (!match?.[1]) return false;
		const candidate = Buffer.from(match[1], 'base64');
		return candidate.length === mac.length && timingSafeEqual(candidate, mac);
	});
}

export function payfitWebhookAuthorized(key: string, request: WebhookRequest) {
	if (request.hubVerified === true) return true;
	const stored = key ? storedKeySchema.safeParse(JSON.parse(key)) : undefined;
	return (
		stored?.success === true &&
		asRecord(bodyFields(request.payload).data).companyId === stored.data[0] &&
		verifyPayfitSignature(request, stored.data[1])
	);
}

function event(type: EventType): CorsairWebhook<PayfitContext, unknown> {
	return {
		match: (request) => bodyFields(request.body).type === type,
		handler: async (ctx, request) => {
			const body = bodyFields(request.payload);
			if (!payfitWebhookAuthorized(ctx.key, request))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid PayFit webhook signature',
				};
			const parsed = schemas[type].safeParse(maskOutput(body, true));
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid PayFit event payload',
				};
			return { success: true, data: parsed.data };
		},
	};
}
export const payfitWebhooks = {
	integration: {
		activated: event('integration.activated'),
		deactivated: event('integration.deactivated'),
	},
	payroll: { run: event('payroll.run') },
};
export const payfitWebhookSchemas = {
	'integration.activated': {
		description: 'A PayFit company activates the integration.',
		payload: activated,
	},
	'integration.deactivated': {
		description: 'A PayFit company deactivates the integration.',
		payload: deactivated,
	},
	'payroll.run': {
		description: 'A payroll run completes for the PayFit company.',
		payload: payroll,
	},
};
export const matchPayfit = (request: RawWebhookRequest) => {
	const type = bodyFields(request.body).type;
	return (
		typeof type === 'string' &&
		Object.hasOwn(schemas, type) &&
		Boolean(header(request.headers, 'svix-id'))
	);
};
export function matchPayfitCompany(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const company = asRecord(bodyFields(request.body).data).companyId;
	return typeof company === 'string' && company
		? { linkType: 'company_id', externalId: company }
		: null;
}
