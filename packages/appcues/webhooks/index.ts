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
	AppcuesContext,
	AppcuesPlugin,
	AppcuesPluginOptions,
} from '../index';

const events = {
	'appcues:flow_started': 'flows.started',
	'appcues:flow_completed': 'flows.completed',
	'appcues:flow_skipped': 'flows.skipped',
	'appcues:step_interacted': 'flows.buttonClicked',
	'appcues:form_submitted': 'flows.formSubmitted',
	'appcues:checklist_shown': 'checklists.shown',
	'appcues:checklist_item_completed': 'checklists.itemCompleted',
	'appcues:checklist_completed': 'checklists.completed',
	'appcues:checklist_skipped': 'checklists.skipped',
	'appcues:nps_survey_started': 'nps.started',
	'appcues:nps_score': 'nps.scored',
	'appcues:nps_feedback': 'nps.feedbackGiven',
	'appcues:v2:experience_started': 'experiences.started',
	'appcues:v2:experience_dismissed': 'experiences.dismissed',
	'appcues:v2:step_interaction': 'experiences.interacted',
} as const;
type Event = keyof typeof events;
const about: Record<Event, string> = {
	'appcues:flow_started': 'A user saw the first step of a classic Flow.',
	'appcues:flow_completed': 'A user finished a classic Flow.',
	'appcues:flow_skipped': 'A user closed or skipped a classic Flow.',
	'appcues:step_interacted':
		'A user clicked a button or link in a classic Flow. Read users.listEvents for the details.',
	'appcues:form_submitted':
		'A user sent a form in a classic Flow. The answers are not passed on. Read users.listEvents for the details.',
	'appcues:checklist_shown': 'A user saw a Checklist.',
	'appcues:checklist_item_completed': 'A user completed a Checklist item.',
	'appcues:checklist_completed': 'A user completed every item of a Checklist.',
	'appcues:checklist_skipped':
		'A user closed a Checklist before completing it.',
	'appcues:nps_survey_started': 'A user saw a classic NPS survey.',
	'appcues:nps_score':
		'A user gave a classic NPS score. Read users.listEvents for the details.',
	'appcues:nps_feedback':
		'A user wrote feedback in a classic NPS survey. Read users.listEvents for the details.',
	'appcues:v2:experience_started': 'A user saw a mobile Flow.',
	'appcues:v2:experience_dismissed': 'A user closed a Banner.',
	'appcues:v2:step_interaction':
		'A user clicked a Pin or a button in a mobile Flow. interactionType says which.',
};
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);

const words = z.string().nullish().catch(undefined);
const incoming = z.looseObject({
	name: z.string(),
	id: z.string(),
	account_id: ref,
	timestamp: z.number().nullish().catch(undefined),
	user_id: maybeId,
	group_id: maybeId,
	attributes: z
		.object({
			flowId: maybeId,
			checklistId: maybeId,
			itemId: maybeId,
			experienceId: maybeId,
			experienceType: words,
			stepId: maybeId,
			stepChildId: maybeId,
			interactionType: words,
		})
		.nullish()
		.catch(undefined),
});
const optionalId = ref.nullish();
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	eventId: z.string(),
	occurredAt: z.number().nullish(),
	userId: optionalId,
	groupId: optionalId,
	flowId: optionalId,
	checklistId: optionalId,
	itemId: optionalId,
	experienceId: optionalId,
	experienceType: z.string().nullish(),
	stepId: optionalId,
	stepChildId: optionalId,
	interactionType: z.string().nullish(),
});

type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
// JSON may arrive raw from the receiver or already decoded by the SDK.
function parse(body: unknown, _headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (!Object.hasOwn(events, v.name)) return;
		const kind = v.name as Event;
		return normalized.parse({
			kind,
			eventId: v.id,
			occurredAt: v.timestamp,
			userId: v.user_id,
			groupId: v.group_id,
			flowId: v.attributes?.flowId,
			checklistId: v.attributes?.checklistId,
			itemId: v.attributes?.itemId,
			experienceId: v.attributes?.experienceId,
			experienceType: v.attributes?.experienceType,
			stepId: v.attributes?.stepId,
			stepChildId: v.attributes?.stepChildId,
			interactionType: v.attributes?.interactionType,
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

	const signature = header(headers, 'x-apc-signature'),
		at = header(headers, 'x-apc-timestamp');
	// The time is in milliseconds. Five minutes leaves room for slow delivery and still stops a replay.
	if (
		!rawBody ||
		!secret?.trim() ||
		!signature ||
		!at ||
		!/^\d{13}$/.test(at) ||
		Math.abs(Date.now() - Number(at)) > 300_000 ||
		!/^[A-Za-z0-9+/]{43}=$/.test(signature)
	)
		return false;
	return timingSafeEqual(
		Buffer.from(signature, 'base64'),
		createHmac('sha256', secret.trim())
			.update(at + ':' + rawBody)
			.digest(),
	);
}
export function match(req: RawWebhookRequest) {
	return Boolean(header(req.headers, 'x-apc-signature') && parse(req.body));
}
// Requests protectHooks already verified. A slow before hook must not make them look stale.
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<AppcuesContext, Incoming, Payload> {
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
					error: 'Invalid Appcues signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Appcues event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	flows: {
		started: receive('appcues:flow_started'),
		completed: receive('appcues:flow_completed'),
		skipped: receive('appcues:flow_skipped'),
		buttonClicked: receive('appcues:step_interacted'),
		formSubmitted: receive('appcues:form_submitted'),
	},
	checklists: {
		shown: receive('appcues:checklist_shown'),
		itemCompleted: receive('appcues:checklist_item_completed'),
		completed: receive('appcues:checklist_completed'),
		skipped: receive('appcues:checklist_skipped'),
	},
	nps: {
		started: receive('appcues:nps_survey_started'),
		scored: receive('appcues:nps_score'),
		feedbackGiven: receive('appcues:nps_feedback'),
	},
	experiences: {
		started: receive('appcues:v2:experience_started'),
		dismissed: receive('appcues:v2:experience_dismissed'),
		interacted: receive('appcues:v2:step_interaction'),
	},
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
type Result = BeforeHookResult<AppcuesContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: AppcuesContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: AppcuesContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = AppcuesPlugin<AppcuesPluginOptions>['webhookHooks'];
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
								ctx: AppcuesContext,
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
