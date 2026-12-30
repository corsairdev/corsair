import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { ApiframeContext } from '../index';
import { cleanVendorOutput } from '../privacy';

const routing = z.string().regex(/^[a-z0-9][a-z0-9_-]{0,127}$/i);
const auth = z.object({ key: z.string().min(1), routingId: routing });
function parse(raw: string | undefined): unknown {
	if (!raw) return;
	try {
		return JSON.parse(raw);
	} catch {
		return;
	}
}
function header(req: Pick<RawWebhookRequest, 'headers'>, name: string) {
	const value = Object.entries(req.headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}
export function matchApiframe(request: RawWebhookRequest) {
	return (
		Boolean(header(request, 'x-webhook-signature')) &&
		Object.hasOwn(eventTypes, String(readBodyRecord(request)?.event))
	);
}
export function matchApiframeTenant(request: Pick<RawWebhookRequest, 'query'>) {
	const result = routing.safeParse(request.query?.routing_id);
	return result.success
		? { linkType: 'webhook_routing_id', externalId: result.data }
		: null;
}
function event<T extends string>(name: T) {
	const schema = z.looseObject({
		event: z.literal(name),
		jobId: z.string().min(1),
		status: z.string().optional(),
		progress: z.number().min(0).max(100).optional(),
		result: z.record(z.string(), z.json()).optional(),
		error: z.string().nullish(),
	});
	const handler: CorsairWebhook<
		ApiframeContext,
		unknown,
		z.output<typeof schema>
	> = {
		match: (req) => {
			const body = readBodyRecord(req);
			return body?.event === name && typeof body.jobId === 'string';
		},
		handler: async (ctx, req) => {
			const candidate = auth.safeParse(parse(ctx.key));
			if (!req.hubVerified) {
				const id = matchApiframeTenant(req);
				const sig = /^sha256=([a-f0-9]{64})$/.exec(
					header(req, 'x-webhook-signature') ?? '',
				)?.[1];
				if (
					!candidate.success ||
					id?.externalId !== candidate.data.routingId ||
					!sig ||
					req.rawBody === undefined
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Apiframe signature or routing ID.',
					};
				// Apiframe's protocol uses the SHA-256 hex digest of the API key as the HMAC secret.
				const derived = createHash('sha256')
					.update(candidate.data.key)
					.digest('hex');
				const expected = createHmac('sha256', derived)
					.update(req.rawBody)
					.digest();
				if (!timingSafeEqual(Buffer.from(sig, 'hex'), expected))
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Apiframe signature.',
					};
			}
			const data = schema.safeParse(
				cleanVendorOutput(
					req.hubVerified ? req.payload : parse(req.rawBody),
					candidate.success ? [candidate.data.key] : [],
					'',
					true,
				),
			);
			if (!data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Apiframe event.',
				};
			return { success: true, data: data.data };
		},
	};
	return { schema, handler };
}

const eventTypes = {
	completed: event('completed'),
	failed: event('failed'),
	progress: event('progress'),
};
export const webhooks = {
	jobs: {
		completed: eventTypes.completed.handler,
		failed: eventTypes.failed.handler,
		progress: eventTypes.progress.handler,
	},
};
export const webhookSchemas = {
	'jobs.completed': { response: eventTypes.completed.schema },
	'jobs.failed': { response: eventTypes.failed.schema },
	'jobs.progress': { response: eventTypes.progress.schema },
};
