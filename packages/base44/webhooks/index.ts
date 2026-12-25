import { createPublicKey, verify as verifySignature } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';

import { z } from 'zod';

import type {
	Base44Context,
	Base44Plugin,
	Base44PluginOptions,
} from '../index';

const events = {
	'app.created': 'app.created',
	'app.published': 'app.published',
	'app.unpublished': 'app.unpublished',
	'app.deleted': 'app.deleted',
	'app.restored': 'app.restored',
	'chat.turn_started': 'chat.turnStarted',
	'chat.turn_ended': 'chat.turnEnded',
	'credits.threshold_reached': 'credits.thresholdReached',
} as const;
type Event = keyof typeof events;
const about: Record<Event, string> = {
	'app.created': 'An app was made, copied or imported.',
	'app.published': 'A version of an app went live.',
	'app.unpublished':
		'An app was taken offline by a person, a policy or a plan change.',
	'app.deleted': 'An app was moved to the trash. It can still come back.',
	'app.restored': 'An app came back from the trash.',
	'chat.turn_started': 'The AI started working on a message.',
	'chat.turn_ended':
		'The AI stopped working on a message. status says whether it finished, waits for an answer, failed, was cancelled or interrupted.',
	'credits.threshold_reached':
		'A workspace used 50, 75, 90 or 100 percent of a monthly credit budget.',
};
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);

// CloudEvents 1.0. A later version keeps its name and adds fields: app.created.v1, app.created.v2.
const incoming = z.looseObject({
	id: z.string(),
	type: z.string(),
	time: z.string().nullish(),
	source: z.string().regex(/^https:\/\/base44\.com\//),
	data: z.looseObject({
		app_id: maybeId,
		workspace_id: maybeId,
		owner_id: maybeId,
		app_type: maybeId,
		published_version: maybeId,
		message_id: maybeId,
		conversation_id: maybeId,
		continues_message_id: maybeId,
		status: maybeId,
		budget: maybeId,
		threshold_percent: maybeId,
		used: maybeId,
		limit: maybeId,
		period_end: maybeId,
	}),
});
const optionalId = ref.nullish();
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	id: z.string(),
	time: z.string().nullish(),
	appId: optionalId,
	workspaceId: optionalId,
	ownerId: optionalId,
	appType: optionalId,
	publishedVersion: optionalId,
	messageId: optionalId,
	conversationId: optionalId,
	continuesMessageId: optionalId,
	status: optionalId,
	budget: optionalId,
	thresholdPercent: optionalId,
	used: optionalId,
	limit: optionalId,
	periodEnd: optionalId,
});

type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
// JSON may arrive raw from the receiver or already decoded by the SDK.
function parse(body: unknown, _headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		const type = v.type.replace(/\.v\d+$/, '');
		if (!Object.hasOwn(events, type)) return;
		const kind = type as Event,
			d = v.data;
		return normalized.parse({
			kind,
			id: v.id,
			time: v.time,
			appId: d.app_id,
			workspaceId: d.workspace_id,
			ownerId: d.owner_id,
			appType: d.app_type,
			publishedVersion: d.published_version,
			messageId: d.message_id,
			conversationId: d.conversation_id,
			continuesMessageId: d.continues_message_id,
			status: d.status,
			budget: d.budget,
			thresholdPercent: d.threshold_percent,
			used: d.used,
			limit: d.limit,
			periodEnd: d.period_end,
		});
	} catch {
		return;
	}
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([n]) => n.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}
// Base44 publishes Ed25519 keys as whpk_ and the base64 of 32 bytes. Node wants this fixed prefix in front of them.
const spki = Buffer.from('302a300506032b6570032100', 'hex');
// https://docs.base44.com/developers/references/outbound-webhooks/get-started/verifying-requests
function signed(
	headers: RawWebhookRequest['headers'],
	rawBody: string | undefined,
	secret: string,
) {
	const id = header(headers, 'webhook-id'),
		time = header(headers, 'webhook-timestamp');
	const given = (header(headers, 'webhook-signature') ?? '')
		.split(' ')
		.filter((part) => part.startsWith('v1a,'))
		.map((part) => Buffer.from(part.slice(4), 'base64'))
		.filter((part) => part.length === 64);
	if (
		!rawBody ||
		!id ||
		!time ||
		!/^\d+$/.test(time) ||
		Math.abs(Date.now() / 1000 - Number(time)) > 300 ||
		!given.length
	)
		return false;
	const text = Buffer.from(id + '.' + time + '.' + rawBody);
	// Two keys are valid while a workspace changes its key.
	return secret
		.trim()
		.split(/\s+/)
		.some((part) => {
			const raw = Buffer.from(part.replace(/^whpk_/, ''), 'base64');
			if (raw.length !== 32) return false;
			const key = createPublicKey({
				key: Buffer.concat([spki, raw]),
				format: 'der',
				type: 'spki',
			});
			return given.some((signature) =>
				verifySignature(null, text, key, signature),
			);
		});
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { headers, rawBody } = request;

	return signed(headers, rawBody, secret);
}
export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'webhook-signature') &&
			(parse(req.body) || readTest(req.body)),
	);
}
// Requests protectHooks already verified. A slow before hook must not make them look stale.
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<Base44Context, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body)?.kind === event,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!transformed.has(request) &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Base44 signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Base44 event',
				};
			return { success: true, data };
		},
	};
}
// Base44 turns an address on only when it returns the challenge of a signed test.
const test = z.looseObject({
	type: z.string().regex(/^webhook\.test\.v\d+$/),
	data: z.looseObject({ challenge: z.string() }),
});
const readTest = (body: unknown) =>
	test.safeParse(typeof body === 'string' ? readJson(body) : body).data;
// A server of your own gets the test here. Hub answers it through webhookContract.handshake.
const setupTest: CorsairWebhook<
	Base44Context,
	z.input<typeof test>,
	{ ready: true }
> = {
	match: (req) =>
		Boolean(header(req.headers, 'webhook-signature') && readTest(req.body)),
	handler: async (ctx, request) => {
		const found = readTest(request.rawBody ?? request.payload);
		if (!found || (request.hubVerified !== true && !verify(request, ctx.key)))
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Base44 signature',
			};
		return {
			success: true,
			returnToSender: { challenge: found.data.challenge },
			data: { ready: true },
		};
	},
};
export const webhooks = {
	app: {
		created: receive('app.created'),
		published: receive('app.published'),
		unpublished: receive('app.unpublished'),
		deleted: receive('app.deleted'),
		restored: receive('app.restored'),
	},
	chat: {
		turnStarted: receive('chat.turn_started'),
		turnEnded: receive('chat.turn_ended'),
	},
	setup: { test: setupTest },
	credits: { thresholdReached: receive('credits.threshold_reached') },
};
// A before hook gets this flat record, never the delivery itself.
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: normalized.extend({ kind: z.literal(event as Event) }),
			response: normalized,
			description: about[event as Event],
		},
	]),
);
// The value is JSON whose fields differ per operation or account, so no stricter type fits.
function readJson(text: string | undefined): unknown {
	try {
		return JSON.parse(text ?? '');
	} catch {
		return undefined;
	}
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const p = parse(req.rawBody);
		return p ? events[p.kind] : null;
	},
	handshake(request, secret) {
		const found = readTest(request.rawBody);
		if (!found) return null;
		return signed(request.headers, request.rawBody, secret)
			? { status: 200, body: { challenge: found.data.challenge } }
			: { status: 401, body: { error: 'Invalid Base44 signature' } };
	},
};
// What a hook gets: the flat record for an event, and nothing but the outcome for the setup test.
type SafeHook<Sent, Done> = {
	before?: (
		ctx: Base44Context,
		request: WebhookRequest<Sent>,
	) =>
		| BeforeHookResult<Base44Context, WebhookRequest<Sent>>
		| Promise<BeforeHookResult<Base44Context, WebhookRequest<Sent>>>;
	after?: (
		ctx: Base44Context,
		response: WebhookResponse<Done>,
		passToAfter?: string,
	) => void | Promise<void>;
};
type EventHook = SafeHook<Payload, Payload>;
type SetupHook = SafeHook<Record<string, never>, { ready: true }>;
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: G extends 'setup'
			? SetupHook
			: EventHook;
	};
};
type Hooks = Base44Plugin<Base44PluginOptions>['webhookHooks'];
export function protectHooks(hooks: SafeHooks | undefined): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => {
					// The payload below fits the group: an empty one for the setup test, an event for the rest.
					const before = hook?.before as EventHook['before'];
					if (!before) return [action, hook];
					return [
						action,
						{
							...hook,
							async before(
								ctx: Base44Context,
								request: WebhookRequest<Incoming>,
							) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const isTest =
										group === 'setup' &&
										Boolean(readTest(request.rawBody ?? request.payload));
									const payload = isTest
										? ({} as Payload)
										: parse(
												request.rawBody ?? request.payload,
												request.headers,
											);
									if (
										payload &&
										(isTest || events[payload.kind] === group + '.' + action)
									) {
										const next = await before(ctx, {
											headers: {},
											query: request.query,
											payload,
										});
										const args = { ...request };
										transformed.set(args, next.args.payload);
										return { ...next, args };
									}
								}
								return { ctx, args: request, continue: true };
							},
						},
					];
				}),
			),
		]),
	) as Hooks;
}
