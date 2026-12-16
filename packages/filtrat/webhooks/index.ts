import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { FiltratContext } from '../index';
import { safeOutput } from '../privacy';

const events = {
	signalCreated: [
		'signal.created',
		'A monitor found a post or comment that matched its signal criteria.',
	],
	creditsToppedUp: [
		'credits.topped_up',
		'An automatic top-up purchased credits for the account.',
	],
	creditsAutoTopupFailed: [
		'credits.auto_topup_failed',
		'An automatic credit top-up payment failed.',
	],
	webhookTest: ['webhook.test', 'A Filtrat webhook test was requested.'],
} as const;

const envelope = z.looseObject({
	id: z.string().min(1),
	type: z.string(),
	created_at: z.iso.datetime({ offset: true }),
	workspace_id: z.string().min(1),
	data: z.looseObject({}),
});
type Event = z.infer<typeof envelope>;

const credentials = z.object({
	workspaceId: z.string().min(1),
	secret: z.string().min(1),
});

// The incoming body and decoded JSON are untrusted until the event schema parses them.
function json(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

export function matchFiltratWebhook(request: RawWebhookRequest): boolean {
	const parsed = envelope.safeParse(json(request.body));
	return (
		parsed.success &&
		Object.values(events).some(([event]) => event === parsed.data.type)
	);
}

export function matchFiltratTenant(request: RawWebhookRequest) {
	const parsed = envelope.safeParse(json(request.body));
	return parsed.success
		? { linkType: 'webhook_workspace_id', externalId: parsed.data.workspace_id }
		: null;
}

function verifies(body: string, header: string, secret: string): boolean {
	// https://filtrat.io/help/account-settings/send-signals-to-a-webhook
	const fields = header.split(',').map((field) => field.trim());
	const timestamp = fields
		.find((field) => /^t=\d{1,16}$/.test(field))
		?.slice(2);
	if (!timestamp || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300)
		return false;
	const expected = createHmac('sha256', secret)
		.update(`${timestamp}.${body}`)
		.digest();
	return fields.some(
		(field) =>
			/^v1=[0-9a-f]{64}$/i.test(field) &&
			timingSafeEqual(expected, Buffer.from(field.slice(3), 'hex')),
	);
}

function eventFor(name: keyof typeof events) {
	const [type, description] = events[name];
	const payload = envelope.extend({ type: z.literal(type) });
	// The router gives the handler an unvalidated request body.
	const webhook: CorsairWebhook<FiltratContext, unknown, Event> = {
		match: (request) => payload.safeParse(json(request.body)).success,
		handler: async (ctx, request) => {
			const parsed = payload.safeParse(
				json(request.hubVerified ? request.payload : request.rawBody),
			);
			if (!parsed.success)
				return {
					success: false,
					statusCode: request.rawBody ? 400 : 401,
					error: 'Invalid Filtrat webhook payload',
				};
			const settings = credentials.safeParse(json(ctx.key));
			if (!request.hubVerified) {
				const signature = Object.entries(request.headers).find(
					([name]) => name.toLowerCase() === 'filtrat-signature',
				)?.[1];
				if (
					!settings.success ||
					settings.data.workspaceId !== parsed.data.workspace_id ||
					typeof signature !== 'string' ||
					typeof request.rawBody !== 'string' ||
					!verifies(request.rawBody, signature, settings.data.secret)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Filtrat webhook signature or workspace',
					};
				}
			}
			return {
				success: true,
				statusCode: 200,
				data: {
					...parsed.data,
					data: safeOutput(
						parsed.data.data,
						settings.data?.secret,
					) as Event['data'],
				},
			};
		},
	};
	return { payload, description, webhook };
}

const compiled = (Object.keys(events) as (keyof typeof events)[]).map(
	(name) => [name, eventFor(name)] as const,
);

export const filtratWebhooks = {
	events: Object.fromEntries(
		compiled.map(([name, { webhook }]) => [name, webhook]),
	) as {
		[Name in keyof typeof events]: ReturnType<typeof eventFor>['webhook'];
	},
};

export const filtratWebhookSchemas = Object.fromEntries(
	compiled.map(([name, { payload, description }]) => [
		`events.${name}`,
		{ payload, description },
	]),
);
