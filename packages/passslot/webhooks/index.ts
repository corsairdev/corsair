import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { getHeader, logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import type { PassslotContext } from '../context';

const signatureHeader = 'x-passslot-signature';
const delivery = z.object({ received: z.literal(true) });
const challenge = z.object({ token: z.string().min(1) });

export function isPassslotWebhook(request: RawWebhookRequest): boolean {
	return Boolean(getHeader(request.headers, signatureHeader));
}

function signed(request: WebhookRequest<unknown>, secret: string | undefined) {
	const signature = getHeader(request.headers, signatureHeader);
	if (
		!secret ||
		request.rawBody === undefined ||
		!signature ||
		!/^sha1=[a-f\d]{40}$/i.test(signature)
	)
		return false;
	const expected = createHmac('sha1', secret).update(request.rawBody).digest();
	return timingSafeEqual(expected, Buffer.from(signature.slice(5), 'hex'));
}

function payload<E extends string>(event: E) {
	return z
		.object({
			type: z.literal(event),
			id: z.string().nullish(),
			created: z.string().nullish(),
			data: z.object({}).passthrough().nullish(),
		})
		.passthrough();
}

function eventOf(body: unknown): unknown {
	if (typeof body === 'string') {
		try {
			return eventOf(JSON.parse(body));
		} catch {
			return undefined;
		}
	}
	return typeof body === 'object' && body !== null && 'type' in body
		? body.type
		: undefined;
}

function createWebhook<E extends string>(event: E, label: string) {
	const schema = payload(event);
	const handler: CorsairWebhook<
		PassslotContext,
		z.infer<typeof schema>,
		z.infer<typeof delivery>
	> = {
		match: (request) => eventOf(request.body) === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !signed(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid PassSlot webhook signature',
				};
			}
			const parsed = schema.safeParse(request.payload);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid PassSlot webhook payload',
				};
			}
			if (event === 'webhook.verify') {
				const verification = challenge.safeParse(parsed.data.data);
				if (!verification.success) {
					return {
						success: false,
						statusCode: 400,
						error: 'Missing PassSlot challenge token',
					};
				}
				return {
					success: true,
					returnToSender: { validationToken: verification.data.token },
				};
			}
			await logEventFromContext(
				ctx,
				`passslot.webhook.${event}`,
				{},
				'completed',
			);
			return { success: true, data: { received: true } };
		},
	};
	return {
		handler,
		schema: { description: label, payload: schema, response: delivery },
	};
}

const passCreated = createWebhook(
	'pass.created',
	'A Wallet pass was generated',
);
const passUpdated = createWebhook('pass.updated', 'A Wallet pass was updated');
const passDownloaded = createWebhook(
	'pass.downloaded',
	'A Wallet pass was downloaded',
);
const registrationCreated = createWebhook(
	'registration.created',
	'A device registered a Wallet pass',
);
const registrationDeleted = createWebhook(
	'registration.deleted',
	'A device unregistered a Wallet pass',
);
const scanPerformed = createWebhook(
	'scan.performed',
	'A Wallet pass was scanned',
);
const verification = createWebhook(
	'webhook.verify',
	'PassSlot requests webhook URL verification',
);

export const passslotWebhooks = {
	pass: {
		created: passCreated.handler,
		updated: passUpdated.handler,
		downloaded: passDownloaded.handler,
	},
	registration: {
		created: registrationCreated.handler,
		deleted: registrationDeleted.handler,
	},
	scan: { performed: scanPerformed.handler },
	webhook: { verify: verification.handler },
} as const;

export const passslotWebhookSchemas = {
	'pass.created': passCreated.schema,
	'pass.updated': passUpdated.schema,
	'pass.downloaded': passDownloaded.schema,
	'registration.created': registrationCreated.schema,
	'registration.deleted': registrationDeleted.schema,
	'scan.performed': scanPerformed.schema,
	'webhook.verify': verification.schema,
} as const;
