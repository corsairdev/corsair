import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';

type Headers = RawWebhookRequest['headers'];
function header(headers: Headers, name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string' && value.length <= 2048 ? value : '';
}
function parse(body: unknown): unknown {
	try {
		return typeof body === 'string' ? JSON.parse(body) : body;
	} catch {
		return undefined;
	}
}

import type { Rapid7Context } from '../index';

// https://docs.rapid7.com/insightidr/webhook/
// The exporter signs the raw body only. Check its shape against the unsigned event header.
const timestamp = z.iso.datetime({ offset: true });
const test = z.object({ timestamp, webhook_id: z.uuid() });
const investigation = z.object({
	timestamp,
	investigationRrn: z.string().regex(/^rrn:[A-Za-z0-9:._-]{1,512}$/),
});
function eventName(headers: Headers, body: unknown) {
	const name = header(headers, 'x-rapid7-event');
	const data = parse(body);
	if (name === 'test' && test.safeParse(data).success) return 'exporter.test';
	if (
		name === 'idr_investigation_created' &&
		investigation.safeParse(data).success
	)
		return 'investigations.created';
	return null;
}
function verify(headers: Headers, rawBody: string | undefined, secret: string) {
	const signature = header(headers, 'x-rapid7-signature');
	if (!secret || !rawBody || !/^[A-Za-z0-9+/]{43}=$/.test(signature))
		return false;
	const expected = createHmac('sha256', secret)
		.update(rawBody)
		.digest('base64');
	return timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
}
export function matches({ headers, body }: RawWebhookRequest) {
	return Boolean(
		header(headers, 'x-rapid7-signature') && eventName(headers, body),
	);
}
export const webhookContract: PluginWebhookContract = {
	verify: ({ headers, rawBody }, secret) => verify(headers, rawBody, secret),
	eventName: ({ headers, rawBody }) => eventName(headers, rawBody),
};
function receive<T>(
	action: 'exporter.test' | 'investigations.created',
	schema: z.ZodType<T>,
): CorsairWebhook<Rapid7Context, unknown, T> {
	return {
		match: ({ headers, body }) => eventName(headers, body) === action,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verify(request.headers, request.rawBody, ctx.key ?? '')
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Rapid7 signature',
				};
			const body = parse(request.rawBody ?? request.payload);
			const data = schema.safeParse(body);
			if (eventName(request.headers, body) !== action || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Rapid7 notification',
				};
			return { success: true, statusCode: 200, data: data.data };
		},
	};
}
export const webhooks = {
	exporter: { test: receive('exporter.test', test) },
	investigations: { created: receive('investigations.created', investigation) },
};
export const webhookSchemas = {
	'exporter.test': {
		payload: test,
		response: test,
		description: 'InsightIDR exporter test, with webhook ID and timestamp.',
	},
	'investigations.created': {
		payload: investigation,
		response: investigation,
		description:
			'New InsightIDR investigation, with resource name and timestamp only.',
	},
};
