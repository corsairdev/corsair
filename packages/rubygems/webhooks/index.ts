import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { gemName, version } from '../endpoints/types';
import type { RubyGemsContext, RubyGemsPluginOptions } from '../index';

const pushed = z.object({ name: gemName, version });
type Push = z.output<typeof pushed>;
// Webhook bodies are untrusted until the event parser has checked their shape.
function parse(raw: unknown): Push | undefined {
	try {
		const result = pushed.safeParse(
			typeof raw === 'string' ? JSON.parse(raw) : raw,
		);
		return result.success ? result.data : undefined;
	} catch {
		return undefined;
	}
}

function signature(headers: RawWebhookRequest['headers']) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'authorization',
	);
	const value = matches[0]?.[1];
	return matches.length === 1 &&
		typeof value === 'string' &&
		/^[a-fA-F0-9]{64}$/.test(value)
		? value
		: undefined;
}

export function match(request: RawWebhookRequest) {
	return Boolean(signature(request.headers) && parse(request.body));
}

// RubyGems signs name + version, not the other metadata in the body.
// NotifyWebHookJob uses the legacy signing key or the first API key's
// stored SHA-256 digest. Neither source includes a delivery timestamp.
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const digest = signature(request.headers);
	const event = parse(request.rawBody);
	if (!digest || !event || !secret?.trim()) return false;
	const supplied = Buffer.from(digest, 'hex');
	const hashed = createHash('sha256').update(secret).digest('hex');
	return [secret, hashed].some((key) =>
		timingSafeEqual(
			supplied,
			createHash('sha256')
				.update(event.name + event.version + key)
				.digest(),
		),
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName: (request) => (parse(request.rawBody) ? 'gems.pushed' : null),
};

const receive: CorsairWebhook<RubyGemsContext, Push, Push> = {
	match: (request) => !!parse(request.body),
	handler: async (ctx, request) => {
		if (request.hubVerified !== true && !verify(request, ctx.key))
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid RubyGems signature',
			};
		const data = parse(request.rawBody ?? request.payload);
		return data
			? { success: true, data }
			: { success: false, statusCode: 400, error: 'Invalid RubyGems event' };
	},
};
export const webhooks = { gems: { pushed: receive } };
export const webhookSchemas = {
	'gems.pushed': {
		payload: pushed,
		response: pushed,
		description: 'The gem name and version from a RubyGems push notification.',
	},
};

type Hooks = RubyGemsPluginOptions['webhookHooks'];
export function protectHooks(hooks: Hooks): Hooks {
	const before = hooks?.gems?.pushed?.before;
	if (!before) return hooks;
	return {
		gems: {
			pushed: {
				...hooks.gems?.pushed,
				before(ctx: RubyGemsContext, request: WebhookRequest<Push>) {
					if (request.hubVerified === true || verify(request, ctx.key)) {
						const payload = parse(request.rawBody ?? request.payload);
						if (payload) return before(ctx, { ...request, payload });
					}
					return { ctx, args: request, continue: true };
				},
			},
		},
	};
}
