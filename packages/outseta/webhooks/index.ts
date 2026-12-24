import { createHmac, timingSafeEqual } from 'node:crypto';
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
	OutsetaContext,
	OutsetaPlugin,
	OutsetaPluginOptions,
} from '../index';

const events = {
	account: 'accounts.activity',
	person: 'people.activity',
	deal: 'deals.activity',
	invoice: 'invoices.activity',
	plan: 'plans.activity',
	addon: 'addOns.activity',
} as const;
type Event = keyof typeof events;
const about: Record<Event, string> = {
	account:
		'Something happened to an account: created, changed, stage, plan, payment, invoice, people, or someone on it signed in. Outseta does not name the activity, so call activities.list with this id as EntityUid to see what it was.',
	person:
		'Something happened to a person: created, changed, email list, ticket or email. A sign-in arrives as an account event. Call activities.list with this id as EntityUid to see what it was.',
	deal: 'A deal was created, changed, deleted or came due.',
	invoice:
		'An invoice was created, sent or deleted. Outseta can also send these as account events, so handle both.',
	plan: 'A plan was created or changed.',
	addon: 'An add-on was created or changed.',
};
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);

// The body is the record itself, in Outseta's own field names. Only _objectType says what it is.
const incoming = z.looseObject({
	Uid: z.string(),
	Created: z.string(),
	Updated: z.string(),
	_objectType: z.string().nullish(),
	ActivityEventData: z.json().optional(),
});
const uids = z.union([z.string(), z.array(z.string())]);
const optionalId = ref.nullish();
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	id: z.string(),
	updatedAt: z.string(),
	accountStage: optionalId,
	related: z.record(z.string(), uids).optional(),
});
// Older payloads leave _objectType empty. These fields belong to one record type each.
const marks: [Event, string][] = [
	['account', 'AccountStage'],
	['invoice', 'InvoiceDate'],
	['deal', 'DealPipelineStage'],
	['plan', 'AccountRegistrationMode'],
	['addon', 'BillingAddOnType'],
	['person', 'Email'],
];

type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
// JSON may arrive raw from the receiver or already decoded by the SDK.
function parse(body: unknown, _headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		const named = v._objectType?.toLowerCase();
		const kind = (
			named && Object.hasOwn(events, named)
				? named
				: marks.find(([, field]) => field in v)?.[0]
		) as Event | undefined;
		if (!kind) return;
		// Activity data can quote people. Only its record IDs are passed on.
		const extra = v.ActivityEventData;
		const related =
			extra && typeof extra === 'object'
				? (Object.fromEntries(
						Object.entries(extra).filter(
							([k, x]) => /Uids?$/.test(k) && uids.safeParse(x).success,
						),
					) as Record<string, string | string[]>)
				: undefined;
		return normalized.parse({
			kind,
			id: v.Uid,
			updatedAt: v.Updated,
			accountStage: kind === 'account' ? v.AccountStage : undefined,
			related,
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
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { headers, rawBody } = request;

	// The key is 32 bytes written in hex, and the MAC uses the bytes.
	const given = /^sha256=([a-f0-9]{64})$/i.exec(
		header(headers, 'x-hub-signature-256') ?? '',
	)?.[1];
	if (
		!rawBody ||
		!given ||
		!/^(?:[a-f0-9]{2}){16,}$/i.test(secret?.trim() ?? '')
	)
		return false;
	return timingSafeEqual(
		Buffer.from(given, 'hex'),
		createHmac('sha256', Buffer.from(secret.trim(), 'hex'))
			.update(rawBody)
			.digest(),
	);
}
export function match(req: RawWebhookRequest) {
	return Boolean(header(req.headers, 'x-hub-signature-256') && parse(req.body));
}
// Requests protectHooks already verified. A slow before hook must not make them look stale.
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<OutsetaContext, Incoming, Payload> {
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
					error: 'Invalid Outseta signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Outseta event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	accounts: { activity: receive('account') },
	people: { activity: receive('person') },
	deals: { activity: receive('deal') },
	invoices: { activity: receive('invoice') },
	plans: { activity: receive('plan') },
	addOns: { activity: receive('addon') },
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
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const p = parse(req.rawBody);
		return p ? events[p.kind] : null;
	},
};
type Result = BeforeHookResult<OutsetaContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: OutsetaContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: OutsetaContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = OutsetaPlugin<OutsetaPluginOptions>['webhookHooks'];
export function protectHooks(hooks: SafeHooks | undefined): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => {
					const before = hook?.before;
					if (!before) return [action, hook];
					return [
						action,
						{
							...hook,
							async before(
								ctx: OutsetaContext,
								request: WebhookRequest<Incoming>,
							) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(
										request.rawBody ?? request.payload,
										request.headers,
									);
									if (
										payload &&
										events[payload.kind] === group + '.' + action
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
