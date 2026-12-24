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
	FundraiseUpContext,
	FundraiseUpPlugin,
	FundraiseUpPluginOptions,
} from '../index';

const events = {
	'donation.created': 'donations.created',
	'donation.success': 'donations.succeeded',
	'donation.pending_scheduled': 'donations.scheduled',
	'donation.updated': 'donations.updated',
	'donation.refunded': 'donations.refunded',
	'recurring_plan.activated': 'recurringPlans.activated',
	'recurring_plan.scheduled': 'recurringPlans.scheduled',
	'recurring_plan.canceled': 'recurringPlans.canceled',
	'recurring_plan.terms_updated': 'recurringPlans.termsUpdated',
	'recurring_plan.details_updated': 'recurringPlans.preferencesUpdated',
	'tribute.created': 'tributes.created',
	'tribute.updated': 'tributes.updated',
	'supporter.created': 'supporters.created',
	'supporter.updated': 'supporters.updated',
	ping: 'connection.pinged',
} as const;
type Event = keyof typeof events;
const aliases: Record<string, Event> = {
	'donation.successful': 'donation.success',
	'donation.scheduled': 'donation.pending_scheduled',
	'recurring_plan.cancelled': 'recurring_plan.canceled',
	'recurring_plan.payment_terms_updated': 'recurring_plan.terms_updated',
	'recurring_plan.supporter_preferences_updated':
		'recurring_plan.details_updated',
};
const about: Record<Event, string> = {
	'donation.created': 'A donation was created.',
	'donation.success': 'A donation was paid.',
	'donation.pending_scheduled': 'A donation was scheduled for later.',
	'donation.updated': 'A donation changed. changedFields names what.',
	'donation.refunded': 'A donation was refunded.',
	'recurring_plan.activated': 'A recurring plan started.',
	'recurring_plan.scheduled': 'A recurring plan was scheduled to start later.',
	'recurring_plan.canceled': 'A recurring plan was canceled.',
	'recurring_plan.terms_updated':
		"A recurring plan's amount, frequency or date changed.",
	'recurring_plan.details_updated':
		'A supporter changed the preferences on their recurring plan.',
	'tribute.created': 'A tribute was added to a donation.',
	'tribute.updated': 'A tribute changed.',
	'supporter.created': 'A supporter was created.',
	'supporter.updated': "A supporter's details changed.",
	ping: 'Someone pressed Ping in the dashboard to test the address.',
};
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);

// A dashboard ping has no data. The record under data.object differs by event, so only its IDs are read.
// A linked record is an object with an ID, or the ID alone.
const linked = z
	.union([z.object({ id: maybeId }), ref.transform((id) => ({ id }))])
	.nullish()
	.catch(undefined);
const record = z.object({
	id: maybeId,
	livemode: z.boolean().nullish().catch(undefined),
	account: linked,
	supporter: linked,
	donation: linked,
	recurring_plan: linked,
	campaign: linked,
	designation: linked,
});
const incoming = z.object({
	id: z.string(),
	type: z.string(),
	created_at: z.string().nullish(),
	data: z
		.object({
			object: record.nullish(),
			previous: z.record(z.string(), z.unknown()).nullish().catch(undefined),
		})
		.nullish(),
});
const optionalId = ref.nullish();
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	eventId: z.string(),
	occurredAt: z.string().nullish(),
	livemode: z.boolean().nullish(),
	accountId: optionalId,
	donationId: optionalId,
	recurringPlanId: optionalId,
	supporterId: optionalId,
	tributeId: optionalId,
	campaignId: optionalId,
	designationId: optionalId,
	changedFields: z.array(z.string()).optional(),
});

type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
// JSON may arrive raw from the receiver or already decoded by the SDK.
function parse(body: unknown, _headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		// Only the ID of a ping is documented, so its prefix marks one.
		const kind = (
			v.id.startsWith('evt_ping_')
				? 'ping'
				: Object.hasOwn(aliases, v.type)
					? aliases[v.type]
					: v.type
		) as Event;
		if (!Object.hasOwn(events, kind)) return;
		const o = v.data?.object;
		return normalized.parse({
			kind,
			eventId: v.id,
			occurredAt: v.created_at,
			livemode: o?.livemode,
			accountId: o?.account?.id,
			donationId: kind.startsWith('donation.') ? o?.id : o?.donation?.id,
			recurringPlanId: kind.startsWith('recurring_plan.')
				? o?.id
				: o?.recurring_plan?.id,
			supporterId: kind.startsWith('supporter.') ? o?.id : o?.supporter?.id,
			tributeId: kind.startsWith('tribute.') ? o?.id : undefined,
			campaignId: o?.campaign?.id,
			designationId: o?.designation?.id,
			changedFields: v.data?.previous
				? Object.keys(v.data.previous)
				: undefined,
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

	const parts = (header(headers, 'fundraise-signature') ?? '')
		.split(',')
		.map((p) => p.trim().split('=', 2));
	const t = parts.find(([name]) => name === 't')?.[1];
	// The five-minute limit is ours. Fundraise Up signs every attempt afresh and documents no limit.
	if (
		!rawBody ||
		!secret?.trim() ||
		!t ||
		!/^\d+$/.test(t) ||
		Math.abs(Date.now() / 1000 - Number(t)) > 300
	)
		return false;
	const expected = createHmac('sha256', secret.trim())
		.update(t + '.' + rawBody)
		.digest();
	// For 24 hours after a rotation the header has two v1 values, and either may match.
	return parts.some(
		([name, value]) =>
			name === 'v1' &&
			/^[a-f0-9]{64}$/.test(value ?? '') &&
			timingSafeEqual(Buffer.from(value!, 'hex'), expected),
	);
}
export function match(req: RawWebhookRequest) {
	return Boolean(header(req.headers, 'fundraise-signature') && parse(req.body));
}
// Requests protectHooks already verified. A slow before hook must not make them look stale.
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<FundraiseUpContext, Incoming, Payload> {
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
					error: 'Invalid Fundraise Up signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Fundraise Up event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	donations: {
		created: receive('donation.created'),
		succeeded: receive('donation.success'),
		scheduled: receive('donation.pending_scheduled'),
		updated: receive('donation.updated'),
		refunded: receive('donation.refunded'),
	},
	recurringPlans: {
		activated: receive('recurring_plan.activated'),
		scheduled: receive('recurring_plan.scheduled'),
		canceled: receive('recurring_plan.canceled'),
		termsUpdated: receive('recurring_plan.terms_updated'),
		preferencesUpdated: receive('recurring_plan.details_updated'),
	},
	tributes: {
		created: receive('tribute.created'),
		updated: receive('tribute.updated'),
	},
	supporters: {
		created: receive('supporter.created'),
		updated: receive('supporter.updated'),
	},
	connection: { pinged: receive('ping') },
}; // A before hook gets this flat record, never the delivery itself.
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
type Result = BeforeHookResult<FundraiseUpContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: FundraiseUpContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: FundraiseUpContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = FundraiseUpPlugin<FundraiseUpPluginOptions>['webhookHooks'];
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
								ctx: FundraiseUpContext,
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
