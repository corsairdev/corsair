import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { VantaContext } from '../index';

// Route all signed deliveries through one handler. Only the delivery category leaves the receiver.
const opaque = z.union([z.string().min(1), z.number().int()]).transform(String);
const eventSchema = z.object({
	eventType: z.string().min(1).max(128),
	deliveryId: opaque,
	resourceId: opaque,
	vendorId: opaque.optional().catch(undefined),
	auditId: opaque.optional().catch(undefined),
	evidenceId: opaque.optional().catch(undefined),
	commentId: opaque.optional().catch(undefined),
	accessRequestId: opaque.optional().catch(undefined),
	exportId: opaque.optional().catch(undefined),
	questionnaireId: opaque.optional().catch(undefined),
	informationRequestId: opaque.optional().catch(undefined),
	controlId: opaque.optional().catch(undefined),
	relatedId: opaque.optional(),
	relatedType: z.string().optional(),
});
function header(headers: RawWebhookRequest['headers'], key: string) {
	const values = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const value = values[0]?.[1];
	return values.length === 1 && typeof value === 'string' ? value : undefined;
}
// Values from the wire are untrusted until the response or event schema validates them.
function parse(raw: unknown, headers?: RawWebhookRequest['headers']) {
	try {
		if (!raw || (typeof raw !== 'object' && typeof raw !== 'string')) return;
		const body = typeof raw === 'string' ? JSON.parse(raw) : raw;
		const kind = [
			'questionnaire',
			'trustCenter',
			'vendor',
			'audit',
			'informationRequest',
			'evidence',
			'control',
		].find(
			(k) =>
				opaque.safeParse(body?.[k]?.[k === 'trustCenter' ? 'slugId' : 'id'])
					.success,
		);
		if (!kind) return;
		const relatedType = ['comment', 'accessRequest', 'export'].find(
			(key) => opaque.safeParse(body[key]?.id).success,
		);
		const data = {
			vendorId: body?.vendor?.id,
			auditId: body?.audit?.id,
			evidenceId: body?.evidence?.id,
			commentId: body?.comment?.id,
			accessRequestId: body?.accessRequest?.id,
			exportId: body?.export?.id,
			questionnaireId: body?.questionnaire?.id,
			informationRequestId: body?.informationRequest?.id,
			controlId: body?.control?.id,
			...(relatedType ? { relatedType, relatedId: body[relatedType].id } : {}),
			eventType: kind,
			resourceId:
				kind === 'trustCenter' ? body.trustCenter.slugId : body[kind].id,
			deliveryId: headers
				? (header(headers, 'svix-id') ?? header(headers, 'webhook-id'))
				: undefined,
		};
		return eventSchema.safeParse(data).data;
	} catch {
		return undefined;
	}
}
export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'svix-signature') && parse(req.body, req.headers),
	);
}
function verify(
	req: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const raw = req.rawBody;
	const sig = header(req.headers, 'svix-signature');
	if (!secret?.trim() || !raw || !sig || !parse(raw, req.headers)) return false;

	const id = header(req.headers, 'svix-id');
	const ts = header(req.headers, 'svix-timestamp');
	if (
		!id ||
		!ts ||
		!/^\d{10}$/.test(ts) ||
		Math.abs(Math.floor(Date.now() / 1000) - Number(ts)) > 300
	)
		return false;
	const key = Buffer.from(secret.replace(/^whsec_/, ''), 'base64');
	if (!key.length) return false;
	const expected = createHmac('sha256', key)
		.update(id + '.' + ts + '.' + raw)
		.digest('base64');
	return sig
		.split(' ')
		.some(
			(part) =>
				part.startsWith('v1,') &&
				Buffer.byteLength(part.slice(3)) === expected.length &&
				timingSafeEqual(Buffer.from(expected), Buffer.from(part.slice(3))),
		);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName: (req) =>
		parse(req.rawBody, req.headers) ? 'events.received' : null,
};
const received: CorsairWebhook<
	VantaContext,
	unknown,
	z.output<typeof eventSchema>
> = {
	match,
	handler: async (ctx, req) => {
		if (req.hubVerified !== true && !verify(req, ctx.key))
			return { success: false, statusCode: 401, error: 'Invalid signature' };
		const data = parse(req.rawBody ?? req.payload, req.headers);
		if (!data)
			return { success: false, statusCode: 400, error: 'Invalid event' };
		return { success: true, data };
	},
};
export const webhooks = { events: { received } };
export const webhookSchemas = {
	'events.received': {
		payload: z.looseObject({
			questionnaire: z.looseObject({ id: opaque }).optional(),
			vendor: z.looseObject({ id: opaque }).optional(),
			trustCenter: z.looseObject({ slugId: opaque }).optional(),
			informationRequest: z.looseObject({ id: opaque }).optional(),
			audit: z.looseObject({ id: opaque }).optional(),
			control: z.looseObject({ id: opaque }).optional(),
			evidence: z.looseObject({ id: opaque }).optional(),
		}),
		response: eventSchema,
		description: 'Signed Vanta delivery. Customer content is omitted.',
	},
};

import type { VantaPluginOptions } from '../index';

type Hooks = VantaPluginOptions['webhookHooks'];
export function protectHooks(hooks: Hooks): Hooks {
	const handler = hooks?.events?.received;
	const before = handler?.before;
	if (!before) return hooks;
	return {
		events: {
			received: {
				...handler,
				before(ctx, request) {
					if (
						(request.hubVerified || verify(request, ctx.key)) &&
						parse(request.rawBody ?? request.payload, request.headers)
					)
						return before(ctx, request);
					return { ctx, args: request, continue: true as const };
				},
			},
		},
	};
}
