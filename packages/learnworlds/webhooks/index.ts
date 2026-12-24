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
	LearnWorldsContext,
	LearnWorldsPlugin,
	LearnWorldsPluginOptions,
} from '../index';

const events = {
	userUpdated: 'users.updated',
	productBought: 'products.purchased',
	enrolledFreeCourse: 'courses.enrolledFree',
	leadCreated: 'leads.created',
	awardedCertificate: 'certificates.awarded',
	courseCompleted: 'courses.completed',
	learningProgramCompleted: 'programs.completed',
	subscriptionPaymentPlanBought: 'subscriptions.purchased',
	subscriptionPaymentPlanCanceled: 'subscriptions.canceled',
	subscriptionTrialStarted: 'subscriptions.trialStarted',
	subscriptionTrialWillEnd: 'subscriptions.trialEnding',
	previewedFree: 'courses.previewed',
	subscriptionUpdated: 'subscriptions.updated',
	userUnenrolledFromProduct: 'users.unenrolled',
	userTagAdded: 'users.tagAdded',
	userTagDeleted: 'users.tagRemoved',
	paymentCreated: 'payments.created',
} as const;
type Event = keyof typeof events;
const about: Record<Event, string> = {
	userUpdated: 'A learner registered or their profile changed.',
	productBought: 'A learner bought a course, bundle or other product.',
	enrolledFreeCourse: 'A learner enrolled in a free course.',
	leadCreated:
		'A visitor left their email. The event has no lead ID, so call leads.list for the details.',
	awardedCertificate: 'A learner earned a certificate.',
	courseCompleted: 'A learner completed a course.',
	learningProgramCompleted: 'A learner completed a learning program.',
	subscriptionPaymentPlanBought:
		'A subscription or installment payment went through.',
	subscriptionPaymentPlanCanceled:
		'A subscription or installment was canceled.',
	subscriptionTrialStarted: 'A subscription trial started.',
	subscriptionTrialWillEnd: 'A subscription trial ends in three days.',
	previewedFree: 'A learner opened a free preview section.',
	subscriptionUpdated: 'A learner moved to another subscription plan.',
	userUnenrolledFromProduct: 'A learner lost access to a product.',
	userTagAdded: 'Tags were added to a learner.',
	userTagDeleted: 'Tags were removed from a learner.',
	paymentCreated: 'A payment was recorded.',
};
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);

const linked = z.object({ id: maybeId }).nullish().catch(undefined);
const product = z
	.object({ id: maybeId, type: z.string().nullish().catch(undefined) })
	.nullish()
	.catch(undefined);
const incoming = z.object({
	type: z.string(),
	school_id: ref,
	trigger: z.string().optional(),
	data: z.object({
		id: maybeId,
		course: linked,
		// Subscription payments nest the learner one level deeper.
		user: z.object({ id: maybeId, user: linked }).nullish().catch(undefined),
		payment: z
			.object({
				id: maybeId,
				user_id: maybeId,
				transaction_id: maybeId,
				product,
			})
			.nullish()
			.catch(undefined),
		certificate: z
			.object({ id: maybeId, course_id: maybeId })
			.nullish()
			.catch(undefined),
		learningProgram: linked,
		subscription: linked,
		product,
		plan: linked,
		new_plan: linked,
	}),
});
const optionalId = ref.nullish();
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	schoolId: ref,
	userId: optionalId,
	courseId: optionalId,
	paymentId: optionalId,
	transactionId: optionalId,
	certificateId: optionalId,
	programId: optionalId,
	subscriptionId: optionalId,
	productId: optionalId,
	productType: z.string().nullish(),
	planId: optionalId,
	newPlanId: optionalId,
});

type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
// JSON may arrive raw from the receiver or already decoded by the SDK.
function parse(body: unknown, _headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (!Object.hasOwn(events, v.type)) return;
		const kind = v.type as Event;
		const bought = v.data.product ?? v.data.payment?.product;
		return normalized.parse({
			kind,
			schoolId: v.school_id,
			userId:
				v.data.user?.id ??
				v.data.user?.user?.id ??
				v.data.payment?.user_id ??
				v.data.id,
			courseId: v.data.course?.id ?? v.data.certificate?.course_id,
			paymentId: v.data.payment?.id,
			transactionId: v.data.payment?.transaction_id,
			certificateId: v.data.certificate?.id,
			programId: v.data.learningProgram?.id,
			subscriptionId: v.data.subscription?.id,
			productId: bought?.id,
			productType: bought?.type,
			planId: v.data.plan?.id,
			newPlanId: v.data.new_plan?.id,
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

	// LearnWorlds sends a pre-shared value, not a MAC over the request.
	const given = header(headers, 'learnworlds-webhook-signature');
	if (!given || !secret?.trim() || !rawBody) return false;
	const expected = Buffer.from('v1=' + secret.replace(/^v1=/, ''));
	const actual = Buffer.from(given);
	return (
		expected.length > 3 &&
		actual.length === expected.length &&
		timingSafeEqual(expected, actual)
	);
}
export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'learnworlds-webhook-signature') && parse(req.body),
	);
}
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<LearnWorldsContext, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body)?.kind === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid LearnWorlds signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid LearnWorlds event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	users: {
		updated: receive('userUpdated'),
		unenrolled: receive('userUnenrolledFromProduct'),
		tagAdded: receive('userTagAdded'),
		tagRemoved: receive('userTagDeleted'),
	},
	products: { purchased: receive('productBought') },
	courses: {
		enrolledFree: receive('enrolledFreeCourse'),
		completed: receive('courseCompleted'),
		previewed: receive('previewedFree'),
	},
	leads: { created: receive('leadCreated') },
	certificates: { awarded: receive('awardedCertificate') },
	programs: { completed: receive('learningProgramCompleted') },
	subscriptions: {
		purchased: receive('subscriptionPaymentPlanBought'),
		canceled: receive('subscriptionPaymentPlanCanceled'),
		trialStarted: receive('subscriptionTrialStarted'),
		trialEnding: receive('subscriptionTrialWillEnd'),
		updated: receive('subscriptionUpdated'),
	},
	payments: { created: receive('paymentCreated') },
};
// A before hook gets the flat record below, never the delivery itself.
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
type Result = BeforeHookResult<LearnWorldsContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: LearnWorldsContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: LearnWorldsContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = LearnWorldsPlugin<LearnWorldsPluginOptions>['webhookHooks'];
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
								ctx: LearnWorldsContext,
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
