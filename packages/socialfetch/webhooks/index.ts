import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import type { SocialfetchContext } from '../index';
import type { SocialfetchEventName, SocialfetchEvents } from './events';
import { eventDescriptions, eventNameOf, eventSchemas } from './events';
import { subscribe, unsubscribe } from './subscribe';

export type { SocialfetchEventName, SocialfetchEvents } from './events';

/** Social Fetch's own window: an older signed request can't be replayed. */
const TOLERANCE_SECONDS = 300;

type Headers = RawWebhookRequest['headers'];

function header(headers: Headers, name: string): string | undefined {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : undefined;
}

/**
 * `socialfetch-signature: t=<unix seconds>,v1=<hex>`: HMAC-SHA256 over
 * `{t}.{raw body}`, keyed with the whole `sfwh_...` secret. For 24 hours after
 * a secret is rotated there are two `v1` values, and either one is enough.
 */
export function verifySignature(
	request: { headers: Headers; rawBody?: string },
	secret: string,
	now: number = Date.now(),
): boolean {
	const signature = header(request.headers, 'socialfetch-signature');
	if (!secret?.trim() || !signature || !request.rawBody) return false;
	const parts = signature.split(',').map((part) => part.trim());
	const timestamp = parts.find((part) => part.startsWith('t='))?.slice(2) ?? '';
	if (!/^\d{1,12}$/.test(timestamp)) return false;
	if (Math.abs(now / 1000 - Number(timestamp)) > TOLERANCE_SECONDS)
		return false;
	const expected = createHmac('sha256', secret)
		.update(`${timestamp}.${request.rawBody}`)
		.digest();
	return parts
		.filter((part) => /^v1=[a-f0-9]{64}$/.test(part))
		.some((part) =>
			timingSafeEqual(Buffer.from(part.slice(3), 'hex'), expected),
		);
}

/** The type in the signed body. The header that repeats it isn't signed. */
// `unknown`: the body is read before its signature is checked, so nothing about it is known.
function eventIn(body: unknown): SocialfetchEventName | undefined {
	try {
		const value: unknown = typeof body === 'string' ? JSON.parse(body) : body;
		if (typeof value !== 'object' || value === null || !('type' in value))
			return undefined;
		return typeof value.type === 'string' ? eventNameOf(value.type) : undefined;
	} catch {
		return undefined;
	}
}

export function matchSocialfetchWebhook(request: RawWebhookRequest): boolean {
	return Boolean(
		header(request.headers, 'socialfetch-signature') && eventIn(request.body),
	);
}

export const webhookContract: PluginWebhookContract = {
	verify: (request, secret) => verifySignature(request, secret),
	eventName: (request) => eventIn(request.rawBody) ?? null,
	subscribe,
	unsubscribe,
};

function receive<Name extends SocialfetchEventName>(
	name: Name,
): CorsairWebhook<
	SocialfetchContext,
	SocialfetchEvents[Name],
	SocialfetchEvents[Name]
> {
	return {
		match: (request) =>
			matchSocialfetchWebhook(request) && eventIn(request.body) === name,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verifySignature(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Social Fetch signature',
				};
			// The verified bytes, not a payload parsed before the check.
			const body = request.rawBody ?? '';
			const parsed =
				eventIn(body) === name
					? eventSchemas[name].safeParse(JSON.parse(body))
					: undefined;
			if (!parsed?.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Social Fetch event',
				};
			return { success: true, data: parsed.data as SocialfetchEvents[Name] };
		},
	};
}

export const socialfetchWebhooksNested = {
	monitors: {
		newItems: receive('monitors.newItems'),
		statusChanged: receive('monitors.statusChanged'),
	},
	savedQueries: {
		matches: receive('savedQueries.matches'),
		spike: receive('savedQueries.spike'),
		threshold: receive('savedQueries.threshold'),
		briefing: receive('savedQueries.briefing'),
		view: receive('savedQueries.view'),
	},
	jobs: { completed: receive('jobs.completed') },
	adTracker: {
		adsLaunched: receive('adTracker.adsLaunched'),
		adsStopped: receive('adTracker.adsStopped'),
		briefReady: receive('adTracker.briefReady'),
		weeklyDigest: receive('adTracker.weeklyDigest'),
	},
	webhookEndpoints: { test: receive('webhookEndpoints.test') },
} as const;

const entry = <Name extends SocialfetchEventName>(name: Name) => ({
	description: eventDescriptions[name],
	payload: eventSchemas[name],
	response: eventSchemas[name],
});

export const socialfetchWebhookSchemas = {
	'monitors.newItems': entry('monitors.newItems'),
	'monitors.statusChanged': entry('monitors.statusChanged'),
	'savedQueries.matches': entry('savedQueries.matches'),
	'savedQueries.spike': entry('savedQueries.spike'),
	'savedQueries.threshold': entry('savedQueries.threshold'),
	'savedQueries.briefing': entry('savedQueries.briefing'),
	'savedQueries.view': entry('savedQueries.view'),
	'jobs.completed': entry('jobs.completed'),
	'adTracker.adsLaunched': entry('adTracker.adsLaunched'),
	'adTracker.adsStopped': entry('adTracker.adsStopped'),
	'adTracker.briefReady': entry('adTracker.briefReady'),
	'adTracker.weeklyDigest': entry('adTracker.weeklyDigest'),
	'webhookEndpoints.test': entry('webhookEndpoints.test'),
};
