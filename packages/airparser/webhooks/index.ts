import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { AirparserContext } from '../index';

const signatureHeader = 'airparser-signature';
const document = z.object({
	_id: z.string().min(1),
	inbox_id: z.string().optional(),
	status: z.string().optional(),
});

function signature(headers: RawWebhookRequest['headers']) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === signatureHeader,
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	const text =
		typeof value === 'string'
			? value
			: value?.length === 1
				? value[0]
				: undefined;
	return text && /^[A-Za-z0-9+/]{43}=$/.test(text)
		? Buffer.from(text, 'base64')
		: undefined;
}

export function matchAirparserWebhook(request: RawWebhookRequest) {
	return Boolean(
		signature(request.headers) && document.safeParse(request.body).success,
	);
}

const documentParsed: CorsairWebhook<
	AirparserContext,
	unknown,
	z.output<typeof document>
> = {
	match: (request) => document.safeParse(request.body).success,
	handler: async (ctx, request) => {
		const parsed = document.safeParse(request.payload);
		if (!parsed.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Airparser document event',
			};
		if (request.hubVerified !== true) {
			const supplied = signature(request.headers);
			if (!request.query?.tenantId || !supplied || !ctx.key || !request.rawBody)
				return {
					success: false,
					statusCode: 401,
					error: 'Airparser callbacks require a tenant and a signed payload',
				};
			const expected = createHmac('sha256', ctx.key)
				.update(request.rawBody)
				.digest();
			if (!timingSafeEqual(expected, supplied))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Airparser webhook signature',
				};
		}
		return { success: true, data: parsed.data };
	},
};

export const airparserWebhooks = { events: { documentParsed } };
export const airparserWebhookSchemas = {
	'events.documentParsed': {
		payload: document,
		description: 'A document completed extraction in Airparser.',
	},
};
