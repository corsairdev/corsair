import { timingSafeEqual } from 'node:crypto';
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
	MemberPressContext,
	MemberPressPlugin,
	MemberPressPluginOptions,
} from '../index';

const events = {
	'transaction-completed': 'transactions.completed',
	'member-added': 'members.added',
	'member-signup-completed': 'members.signupCompleted',
	'member-account-updated': 'members.accountUpdated',
	'member-deleted': 'members.deleted',
	login: 'members.loggedIn',
	'subscription-created': 'subscriptions.created',
	'subscription-paused': 'subscriptions.paused',
	'subscription-resumed': 'subscriptions.resumed',
	'subscription-stopped': 'subscriptions.stopped',
	'subscription-upgraded': 'subscriptions.upgraded',
	'subscription-downgraded': 'subscriptions.downgraded',
	'subscription-upgraded-to-one-time': 'subscriptions.upgradedToOneTime',
	'subscription-upgraded-to-recurring': 'subscriptions.upgradedToRecurring',
	'subscription-downgraded-to-one-time': 'subscriptions.downgradedToOneTime',
	'subscription-downgraded-to-recurring': 'subscriptions.downgradedToRecurring',
	'subscription-expired': 'subscriptions.expired',
	'transaction-refunded': 'transactions.refunded',
	'transaction-failed': 'transactions.failed',
	'transaction-expired': 'transactions.expired',
	'offline-payment-pending': 'offlinePayments.pending',
	'offline-payment-complete': 'offlinePayments.complete',
	'offline-payment-refunded': 'offlinePayments.refunded',
	'recurring-transaction-completed': 'recurringTransactions.completed',
	'renewal-transaction-completed': 'renewals.completed',
	'recurring-transaction-failed': 'recurringTransactions.failed',
	'recurring-transaction-expired': 'recurringTransactions.expired',
	'non-recurring-transaction-completed': 'oneTimeTransactions.completed',
	'non-recurring-transaction-expired': 'oneTimeTransactions.expired',
	'after-member-signup-reminder': 'reminders.afterMemberSignup',
	'after-signup-abandoned-reminder': 'reminders.afterSignupAbandoned',
	'before-sub-expires-reminder': 'reminders.beforeSubExpires',
	'after-sub-expires-reminder': 'reminders.afterSubExpires',
	'before-sub-renews-reminder': 'reminders.beforeSubRenews',
	'after-cc-expires-reminder': 'reminders.afterCcExpires',
	'before-cc-expires-reminder': 'reminders.beforeCcExpires',
	'before-sub-trial-ends': 'reminders.beforeSubTrialEnds',
	'sub-account-added': 'subAccounts.added',
	'sub-account-removed': 'subAccounts.removed',
	'mpca-course-started': 'courses.started',
	'mpca-course-completed': 'courses.completed',
	'mpca-lesson-started': 'lessons.started',
	'mpca-lesson-completed': 'lessons.completed',
	'mpca-quiz-attempt-completed': 'quizzes.attemptCompleted',
} as const;
type Event = keyof typeof events;
const about: Record<Event, string> = {
	'member-added':
		'Sent when a new member registers but before their payment details are accepted.',
	'member-signup-completed':
		'Sent when a new member completes the signup and their payment is accepted.',
	'member-account-updated':
		'Sent when a member updates his/her account information.',
	'member-deleted': 'Sent when a member is deleted from the system.',
	login: 'Sent when any member logs in.',
	'subscription-created': 'Sent when a subscription is created.',
	'subscription-paused': 'Sent when a subscription is paused.',
	'subscription-resumed': 'Sent when a subscription is resumed.',
	'subscription-stopped': 'Sent when a subscription is cancelled.',
	'subscription-upgraded':
		'Sent on an upgrade. MemberPress has replaced it with upgradedToRecurring and upgradedToOneTime.',
	'subscription-downgraded':
		'Sent on a downgrade. MemberPress has replaced it with downgradedToRecurring and downgradedToOneTime.',
	'subscription-upgraded-to-one-time':
		'Sent when a user upgrades their Subscription and the new Subscription is non-recurring (one-time payment).',
	'subscription-upgraded-to-recurring':
		'Sent when a user upgrades their Subscription and the new Subscription is auto-recurring (payments happen automatically each payment cycle).',
	'subscription-downgraded-to-one-time':
		'Sent when a user downgrades their Subscription and the new Subscription is non-recurring (one-time payment).',
	'subscription-downgraded-to-recurring':
		'Sent when a user downgrades their Subscription and the new Subscription is auto-recurring (payments happen automatically each payment cycle).',
	'subscription-expired': 'Sent when a subscription expires.',
	'transaction-completed':
		'Sent when a transaction has completed on MemberPress.',
	'transaction-refunded': 'Sent when any transaction is refunded.',
	'transaction-failed': 'Sent when any transaction fails.',
	'transaction-expired': 'Sent when any transaction expires.',
	'offline-payment-pending':
		'Sent when "Admin must manually complete transactions" option is enabled on an Offline Payment gateway, and a user has just completed a signup with an offline payment method.',
	'offline-payment-complete':
		'Sent when "Admin must manually complete transactions" option is enabled on an Offline Payment gateway, and an admin has manually marked a transaction as completed.',
	'offline-payment-refunded':
		'Sent when an Admin manually marks an offline transaction as refunded.',
	'recurring-transaction-completed':
		'Sent when a transaction associated with a recurring subscription completes.',
	'renewal-transaction-completed':
		'Sent when the 2nd+ transaction associated with a recurring subscription completes. This does not fire for the first transaction in a recurring subscription, only the 2nd or later payments will trigger this event.',
	'recurring-transaction-failed':
		"Sent when a recurring transaction fails. Because recurring transactions typically involve a 3rd party gateway it's good to know when a payment has failed on the gateway's end.",
	'recurring-transaction-expired':
		"Sent when any transaction associated with a subscription expires. This event will not indicate that a recurring subscription is expiring, just that a transaction associated with it is expiring. If you're looking through a subscription expiration event, try 'subscription-expired'.",
	'non-recurring-transaction-completed':
		'Sent when a non-recurring transaction has completed on MemberPress.',
	'non-recurring-transaction-expired':
		'Sent when any transaction not associated with a subscription expires.',
	'after-member-signup-reminder':
		'Sent when any After Member Signup reminder fires.',
	'after-signup-abandoned-reminder':
		'Sent when any After Member Signup Abandoned reminder fires.',
	'before-sub-expires-reminder':
		'Sent when any Before Subscription Expires reminder fires.',
	'after-sub-expires-reminder':
		'Sent when any After Subscription Expires reminder fires.',
	'before-sub-renews-reminder':
		'Sent when any Before Subscription Renews reminder fires.',
	'after-cc-expires-reminder':
		'Sent when any After Credit Card Expires reminder fires.',
	'before-cc-expires-reminder':
		'Sent when any Before Credit Card Expires reminder fires.',
	'before-sub-trial-ends':
		'Sent when any Before Subscription Trial Ends reminder fires.',
	'sub-account-added':
		'Sent when a sub account is added by the corporate account.',
	'sub-account-removed':
		'Sent when a sub account is removed by the corporate account.',
	'mpca-course-started':
		'Sent when a user views the course for the first time.',
	'mpca-course-completed': 'Sent when a user completes the course.',
	'mpca-lesson-started':
		'Sent when a user views the lesson for the first time.',
	'mpca-lesson-completed': 'Sent when a user completed the lesson.',
	'mpca-quiz-attempt-completed': 'Sent when a user attempts the quiz.',
};
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);

const incoming = z.object({
	event: z.string(),
	type: z.string(),
	data: z.object({
		id: ref,
		member: z
			.union([z.object({ id: maybeId }), ref.transform((id) => ({ id }))])
			.nullish()
			.catch(undefined),
		membership: z
			.union([z.object({ id: maybeId }), ref.transform((id) => ({ id }))])
			.nullish()
			.catch(undefined),
		subscription: z
			.union([z.object({ id: maybeId }), ref.transform((id) => ({ id }))])
			.nullish()
			.catch(undefined),
		status: z.string().nullish().catch(undefined),
	}),
});
const optionalId = ref.nullish();
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	type: z.string(),
	memberId: optionalId,
	transactionId: optionalId,
	subscriptionId: optionalId,
	membershipId: optionalId,
	status: z.string().nullish(),
});

type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
// JSON may arrive raw from the receiver or already decoded by the SDK.
function parse(body: unknown, _headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (!Object.hasOwn(events, v.event)) return;
		const kind = v.event as Event;
		return normalized.parse({
			kind,
			type: v.type,
			memberId: v.type === 'member' ? v.data.id : v.data.member?.id,
			transactionId: v.type === 'transaction' ? v.data.id : undefined,
			subscriptionId:
				v.type === 'subscription' ? v.data.id : v.data.subscription?.id,
			membershipId: v.data.membership?.id,
			status: v.type === 'member' ? undefined : v.data.status,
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

	// MemberPress sends the webhook key itself, not a MAC over the request.
	const given = header(headers, 'memberpress-webhook-key');
	if (!rawBody || !given || !secret?.trim()) return false;
	const expected = Buffer.from(secret.trim());
	const actual = Buffer.from(given);
	return actual.length === expected.length && timingSafeEqual(actual, expected);
}
export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'memberpress-webhook-key') && parse(req.body),
	);
}
// Requests protectHooks already verified. A slow before hook must not make them look stale.
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<MemberPressContext, Incoming, Payload> {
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
					error: 'Invalid MemberPress signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid MemberPress event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	transactions: {
		completed: receive('transaction-completed'),
		refunded: receive('transaction-refunded'),
		failed: receive('transaction-failed'),
		expired: receive('transaction-expired'),
	},
	members: {
		added: receive('member-added'),
		signupCompleted: receive('member-signup-completed'),
		accountUpdated: receive('member-account-updated'),
		deleted: receive('member-deleted'),
		loggedIn: receive('login'),
	},
	subscriptions: {
		created: receive('subscription-created'),
		paused: receive('subscription-paused'),
		resumed: receive('subscription-resumed'),
		stopped: receive('subscription-stopped'),
		upgraded: receive('subscription-upgraded'),
		downgraded: receive('subscription-downgraded'),
		upgradedToOneTime: receive('subscription-upgraded-to-one-time'),
		upgradedToRecurring: receive('subscription-upgraded-to-recurring'),
		downgradedToOneTime: receive('subscription-downgraded-to-one-time'),
		downgradedToRecurring: receive('subscription-downgraded-to-recurring'),
		expired: receive('subscription-expired'),
	},
	offlinePayments: {
		pending: receive('offline-payment-pending'),
		complete: receive('offline-payment-complete'),
		refunded: receive('offline-payment-refunded'),
	},
	recurringTransactions: {
		completed: receive('recurring-transaction-completed'),
		failed: receive('recurring-transaction-failed'),
		expired: receive('recurring-transaction-expired'),
	},
	renewals: { completed: receive('renewal-transaction-completed') },
	oneTimeTransactions: {
		completed: receive('non-recurring-transaction-completed'),
		expired: receive('non-recurring-transaction-expired'),
	},
	reminders: {
		afterMemberSignup: receive('after-member-signup-reminder'),
		afterSignupAbandoned: receive('after-signup-abandoned-reminder'),
		beforeSubExpires: receive('before-sub-expires-reminder'),
		afterSubExpires: receive('after-sub-expires-reminder'),
		beforeSubRenews: receive('before-sub-renews-reminder'),
		afterCcExpires: receive('after-cc-expires-reminder'),
		beforeCcExpires: receive('before-cc-expires-reminder'),
		beforeSubTrialEnds: receive('before-sub-trial-ends'),
	},
	subAccounts: {
		added: receive('sub-account-added'),
		removed: receive('sub-account-removed'),
	},
	courses: {
		started: receive('mpca-course-started'),
		completed: receive('mpca-course-completed'),
	},
	lessons: {
		started: receive('mpca-lesson-started'),
		completed: receive('mpca-lesson-completed'),
	},
	quizzes: { attemptCompleted: receive('mpca-quiz-attempt-completed') },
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
type Result = BeforeHookResult<MemberPressContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: MemberPressContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: MemberPressContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = MemberPressPlugin<MemberPressPluginOptions>['webhookHooks'];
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
								ctx: MemberPressContext,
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
