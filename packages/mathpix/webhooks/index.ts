import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { MathpixContext, MathpixPluginOptions } from '../index';

const id = z.string().min(1);
const file = { file_id: id, job_id: id.optional(), custom_id: id.optional() };
const notice = z.discriminatedUnion('event', [
	z.object({
		...file,
		event: z.literal('file.completed'),
		status: z.literal('completed'),
	}),
	z.object({
		...file,
		event: z.literal('file.error'),
		status: z.literal('error'),
		error: z.string().optional(),
	}),
	z.object({
		event: z.literal('job.completed'),
		job_id: id,
		status: z.literal('completed'),
	}),
]);
type Notice = z.output<typeof notice>;
// Self-hosted deliveries can be raw strings or untrusted parsed JSON. Validate both before routing.
function parse(body: unknown) {
	try {
		return notice.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}
function signature(headers: WebhookRequest['headers']) {
	const value = Object.entries(headers).find(
		([name]) => name.toLowerCase() === 'mathpix-signature',
	)?.[1];
	return Array.isArray(value) ? value.join(',') : value;
}
function verify(
	{ headers, rawBody }: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	if (!rawBody || !secret) return false;
	const parts =
		signature(headers)
			?.split(',')
			.map((v) => v.trim()) ?? [];
	const stamps = parts.filter((v) => v.startsWith('t='));
	const t = stamps[0]?.slice(2);
	if (
		stamps.length !== 1 ||
		!t ||
		!/^\d{1,12}$/.test(t) ||
		Math.abs(Date.now() / 1000 - Number(t)) > 300
	)
		return false;
	// Mathpix signs the exact bytes with the full UTF-8 secret. Two v1 values coexist during rotation.
	const digest = createHmac('sha256', secret)
		.update(t + '.')
		.update(rawBody)
		.digest();
	return parts.some(
		(v) =>
			/^v1=[a-fA-F0-9]{64}$/.test(v) &&
			timingSafeEqual(digest, Buffer.from(v.slice(3), 'hex')),
	);
}
export function matchesMathpix(request: RawWebhookRequest) {
	return !!signature(request.headers) && !!parse(request.body);
}
export const mathpixWebhookContract: PluginWebhookContract = {
	verify,
	eventName: (request) => parse(request.rawBody)?.event ?? null,
};
type Schemas = typeof mathpixWebhookSchemas;
// Hooks see every documented field of their event. Handlers return only the
// identifiers and status.
function hook<E extends Notice['event']>(
	event: E,
): CorsairWebhook<
	MathpixContext,
	z.output<Schemas[E]['payload']>,
	z.output<Schemas[E]['response']>
> {
	return {
		match: (r) => parse(r.body)?.event === event,
		handler: async (ctx, r) => {
			if (!r.hubVerified && !verify(r, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Mathpix signature',
				};
			const data = parse(r.rawBody ?? r.payload);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Unexpected Mathpix event',
				};
			// The check above ties this notice to the event, which TypeScript
			// can't follow through a type parameter.
			return {
				success: true,
				data: data as z.output<Schemas[E]['response']>,
			};
		},
	};
}
export const mathpixWebhooks = {
	file: { completed: hook('file.completed'), error: hook('file.error') },
	job: { completed: hook('job.completed') },
};
export const mathpixWebhookSchemas = {
	'file.completed': {
		description:
			'Self-hosted SDK only. A document and its requested formats have finished. Check individual format states before downloading.',
		payload: notice.options[0].extend({
			num_pages: z.number().optional(),
			num_pages_completed: z.number().optional(),
			formats: z.record(z.string(), z.string()).optional(),
			destination_uri: z.string().optional(),
			destination_basename: z.string().optional(),
		}),
		response: notice.options[0],
	},
	'file.error': {
		description:
			'Self-hosted SDK only. OCR failed for a document. Look up the file ID for details.',
		payload: notice.options[1].extend({
			num_pages: z.number().optional(),
			num_pages_completed: z.number().optional(),
			error_info: z.object({ id, message: z.string() }).optional(),
		}),
		response: notice.options[1],
	},
	'job.completed': {
		description:
			'Self-hosted SDK only. A finalized batch finished. Inspect jobs.get for failure counts.',
		payload: notice.options[2].extend({
			file_count: z.number().optional(),
			files_completed: z.number().optional(),
			files_errored: z.number().optional(),
			num_pages_sent: z.number().optional(),
			num_pages_completed: z.number().optional(),
		}),
		response: notice.options[2],
	},
};

// The SDK runs before hooks ahead of the handler. Validate the signed bytes first.
type Hooks = MathpixPluginOptions['webhookHooks'];
type EventHooks<P, After> = {
	before?: (
		ctx: MathpixContext,
		request: WebhookRequest<P>,
	) =>
		| BeforeHookResult<MathpixContext, WebhookRequest<P>>
		| Promise<BeforeHookResult<MathpixContext, WebhookRequest<P>>>;
	after?: After;
};
function protect<P, After>(
	hooks: EventHooks<P, After> | undefined,
): EventHooks<P, After> | undefined {
	const before = hooks?.before;
	if (!before) return hooks;
	return {
		...hooks,
		before: async (ctx, request) => {
			if (request.hubVerified === true || verify(request, ctx.key))
				return before(ctx, request);
			return { ctx, args: request, continue: true };
		},
	};
}
export function verifiedHooks(hooks: Hooks): Hooks {
	if (!hooks) return undefined;
	return {
		file: {
			completed: protect(hooks.file?.completed),
			error: protect(hooks.file?.error),
		},
		job: { completed: protect(hooks.job?.completed) },
	};
}
