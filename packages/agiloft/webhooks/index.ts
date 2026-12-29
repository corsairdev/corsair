import { createHash, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { AgiloftContext } from '../index';
import { maskOutput } from '../privacy';

const payload = z.looseObject({});
type AgiloftEvent = z.output<typeof payload>;

export function agiloftWebhookChallenge(code: string): Response {
	if (!code || /[\r\n]/.test(code)) return new Response(null, { status: 400 });
	return new Response(null, { headers: { 'Verification-Code': code } });
}

function tenantId(query: RawWebhookRequest['query']) {
	return query?.agiloft === 'events' && typeof query.tenantId === 'string'
		? query.tenantId
		: undefined;
}

export function matchAgiloftWebhook(request: RawWebhookRequest) {
	return Boolean(tenantId(request.query));
}

const hash = (value: string) => createHash('sha256').update(value).digest();

const receive: CorsairWebhook<AgiloftContext, unknown, AgiloftEvent> = {
	match: matchAgiloftWebhook,
	handler: async (ctx, request) => {
		const authorization = request.headers.authorization;
		if (
			tenantId(request.query) !== (ctx.tenantId ?? 'default') ||
			!ctx.key ||
			typeof authorization !== 'string' ||
			!timingSafeEqual(hash(authorization), hash(`Bearer ${ctx.key}`))
		)
			return {
				success: false,
				statusCode: 403,
				error: 'Invalid Agiloft webhook authorization',
			};
		const result = payload.safeParse(
			maskOutput(request.payload, ctx.key, true),
		);
		if (!result.success || !Object.keys(result.data).length) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Agiloft webhook payload',
			};
		}
		const code = request.headers['verification-code'];
		return {
			success: true,
			data: result.data,
			...(typeof code === 'string' && code && !/[\r\n]/.test(code)
				? { responseHeaders: { 'Verification-Code': code } }
				: {}),
		};
	},
};

export const agiloftWebhooks = { records: { receive } };
export const agiloftWebhookSchemas = {
	'records.receive': {
		payload,
		description:
			'Receive authenticated Agiloft record deliveries. Fields follow the configured knowledgebase subscription.',
	},
};
