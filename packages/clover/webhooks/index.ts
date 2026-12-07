import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import type { CloverContext } from '../index';

const event = z.looseObject({
	objectId: z.string(),
	type: z.string(),
	ts: z.number(),
});
const payload = z.looseObject({
	appId: z.string().min(1),
	merchants: z.record(z.string(), z.array(event)),
});
const challenge = z.looseObject({ verificationCode: z.string().min(1) });
type Notification = z.infer<typeof payload>;
type Verification = z.infer<typeof challenge>;

function parse(raw: unknown): unknown {
	if (typeof raw !== 'string') return raw;
	try {
		return JSON.parse(raw);
	} catch {
		return undefined;
	}
}

function authHeader(headers: RawWebhookRequest['headers']) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === 'x-clover-auth',
	)?.[1];
	return Array.isArray(value) ? value[0] : value;
}

function requestedApp(query: RawWebhookRequest['query']) {
	const value = query?.clover_app;
	return typeof value === 'string' && /^[a-zA-Z0-9]+$/.test(value)
		? value
		: undefined;
}

export function matchCloverTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const incoming = parse(request.body);
	if (authHeader(request.headers)) {
		const parsed = payload.safeParse(incoming);
		return parsed.success
			? { linkType: 'app_id', externalId: parsed.data.appId }
			: null;
	}
	const appId = requestedApp(request.query);
	return appId && challenge.safeParse(incoming).success
		? { linkType: 'app_id', externalId: appId }
		: null;
}

export function matchCloverWebhook(request: RawWebhookRequest): boolean {
	return matchCloverTenantWebhook(request) !== null;
}

const delivery: CorsairWebhook<CloverContext, Notification, Notification> = {
	match: (request) =>
		Boolean(authHeader(request.headers)) && matchCloverWebhook(request),
	handler: async (ctx, request) => {
		const secret = ctx.key;
		const auth = authHeader(request.headers);
		const supplied = Buffer.from(auth ?? '');
		const expected = Buffer.from(secret);
		if (
			request.hubVerified !== true &&
			(!secret ||
				supplied.length !== expected.length ||
				!timingSafeEqual(supplied, expected))
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Clover Auth Code',
			};
		}
		const parsed = payload.safeParse(parse(request.rawBody ?? request.payload));
		return parsed.success
			? { success: true, data: parsed.data }
			: {
					success: false,
					statusCode: 400,
					error: 'Invalid Clover notification',
				};
	},
};

const verify: CorsairWebhook<CloverContext, Verification, Verification> = {
	match: (request) =>
		!authHeader(request.headers) && matchCloverWebhook(request),
	handler: async (_ctx, request) => {
		const parsed = challenge.safeParse(
			parse(request.rawBody ?? request.payload),
		);
		if (!requestedApp(request.query) || !parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Clover verification request',
			};
		}
		return { success: true, data: parsed.data };
	},
};

export const cloverWebhooks = { events: { delivery, verify } };
export const cloverWebhookSchemas = {
	'events.delivery': {
		description: 'Clover merchant notification batch.',
		payload,
		response: payload,
	},
	'events.verify': {
		description: 'Clover callback verification message.',
		payload: challenge,
		response: challenge,
	},
};
