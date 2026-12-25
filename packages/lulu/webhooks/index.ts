import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { LuluContext, LuluPluginOptions } from '../index';
import { subscribe, unsubscribe } from './subscribe';

const id = z.union([z.number(), z.string().min(1)]);
const text = z.string().nullish();
// Lulu sends the whole print job. The event keeps the IDs and the status;
// the address and contact email stay behind printJobs.get.
const statusChanged = z.object({
	topic: z.literal('PRINT_JOB_STATUS_CHANGED'),
	data: z.object({
		id,
		external_id: text.catch(undefined),
		order_id: id.nullish().catch(undefined),
		status: z.object({ name: z.string(), changed: text, message: text }),
		line_items: z
			.array(
				z.object({
					id: id.nullish(),
					external_id: text,
					printable_id: text,
					status: z.object({ name: text }).nullish(),
					tracking_id: text,
				}),
			)
			.nullish()
			.catch(undefined),
	}),
});
const name = 'printJobs.statusChanged';

// The body is unchecked until the schema runs.
function parse(body: unknown) {
	try {
		const parsed = statusChanged.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return parsed.success ? parsed.data : undefined;
	} catch {
		return undefined;
	}
}

function signature(headers: RawWebhookRequest['headers']) {
	const found = Object.entries(headers).filter(
		([header]) => header.toLowerCase() === 'lulu-hmac-sha256',
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : undefined;
}

export function match(req: RawWebhookRequest) {
	return Boolean(signature(req.headers) && parse(req.body));
}

function verify(
	req: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const sent = signature(req.headers);
	if (!sent || !/^[0-9a-f]{64}$/i.test(sent) || !secret || !req.rawBody)
		return false;
	const digest = createHmac('sha256', secret).update(req.rawBody).digest();
	return timingSafeEqual(Buffer.from(sent, 'hex'), digest);
}

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName: (req) => (parse(req.rawBody) ? name : null),
	subscribe,
	unsubscribe,
};

const received: CorsairWebhook<
	LuluContext,
	// The incoming payload is checked by the schema in parse, not by its type.
	unknown,
	z.output<typeof statusChanged>
> = {
	match: (req) => parse(req.body) !== undefined,
	handler: async (ctx, req) => {
		if (req.hubVerified !== true && !verify(req, ctx.key))
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Lulu signature',
			};
		// The signature covers the raw body. The payload may carry a before hook's changes.
		const data = parse(req.payload);
		if (!data)
			return { success: false, statusCode: 400, error: 'Invalid Lulu event' };
		return { success: true, data };
	},
};

export const webhooks = { printJobs: { statusChanged: received } };
export const webhookSchemas = {
	[name]: {
		payload: statusChanged,
		response: statusChanged,
		description:
			'A print job moved to a new status, such as UNPAID, IN_PRODUCTION, SHIPPED or CANCELED.',
	},
};

// Core runs a before hook ahead of the handler, so a forged delivery is checked here too.
type Hooks = LuluPluginOptions['webhookHooks'];
export function protectHooks(hooks: Hooks): Hooks {
	const hook = hooks?.printJobs?.statusChanged;
	const before = hook?.before;
	if (!hooks || !before) return hooks;
	return {
		...hooks,
		printJobs: {
			...hooks.printJobs,
			statusChanged: {
				...hook,
				before(ctx: LuluContext, request: WebhookRequest) {
					const payload = parse(request.rawBody ?? request.payload);
					return payload &&
						(request.hubVerified === true || verify(request, ctx.key))
						? before(ctx, { ...request, payload })
						: { ctx, args: request, continue: true };
				},
			},
		},
		// The hook types are generic over every event; this rebuilds the same shape.
	} as Hooks;
}
