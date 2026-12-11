import { verify } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { resolveWiseConnection } from '../auth';
import type { InternalWisePlugin, WiseContext } from '../index';
import { wiseEventTypes } from './event-types';
import { wiseSigningKeys } from './public-keys';

const event = z.looseObject({
	event_type: z.enum(wiseEventTypes),
	subscription_id: z.string().uuid(),
	schema_version: z.string().optional(),
	sent_at: z.string().optional(),
	data: z.looseObject({}),
});
type Event = z.infer<typeof event>;

function signature(headers: RawWebhookRequest['headers']) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === 'x-signature-sha256',
	)?.[1];
	return typeof value === 'string' &&
		value.length <= 1024 &&
		/^[a-zA-Z0-9+/]+={0,2}$/.test(value)
		? Buffer.from(value, 'base64')
		: undefined;
}

function decode(body: unknown) {
	try {
		return event.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}

export function matchWiseTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const body = signature(request.headers) && decode(request.body);
	return body
		? { linkType: 'subscription_id', externalId: body.subscription_id }
		: null;
}

export function matchWiseWebhook(request: RawWebhookRequest) {
	return matchWiseTenantWebhook(request) !== null;
}

export function verifyWiseSignature(
	rawBody: string,
	signed: Uint8Array,
	publicKey: string,
): boolean {
	return verify('RSA-SHA256', Buffer.from(rawBody), publicKey, signed);
}

async function authenticated(
	ctx: WiseContext,
	request: import('corsair/core').WebhookRequest<Event>,
) {
	if (request.hubVerified === true) return true;
	const signed = signature(request.headers);
	const raw = request.rawBody;
	const { sandbox } = await resolveWiseConnection(ctx);
	const key = sandbox ? wiseSigningKeys.sandbox : wiseSigningKeys.production;
	return Boolean(signed && raw && verifyWiseSignature(raw, signed, key));
}

type Hooks = InternalWisePlugin['webhookHooks'];

export function protectWiseWebhookHooks(hooks: Hooks): Hooks {
	const hook = hooks?.events?.receive;
	const before = hook?.before;
	if (!hook || !before) return hooks;
	return {
		events: {
			receive: {
				async before(ctx, request) {
					return (await authenticated(ctx, request))
						? before.call(hook, ctx, request)
						: { ctx, args: request, continue: true };
				},
				after: hook.after?.bind(hook),
			},
		},
	};
}

const receive: CorsairWebhook<WiseContext, Event, Event> = {
	match: matchWiseWebhook,
	handler: async (ctx, request) => {
		if (!(await authenticated(ctx, request))) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Wise signature',
			};
		}
		const data = decode(request.rawBody ?? request.payload);
		return data
			? { success: true, data }
			: { success: false, statusCode: 400, error: 'Invalid Wise event' };
	},
};

export const wiseWebhooks = { events: { receive } };
export const wiseWebhookSchemas = {
	'events.receive': {
		description: 'Wise profile and application webhook notifications.',
		payload: event,
		response: event,
	},
};
