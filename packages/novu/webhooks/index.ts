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

import type { NovuContext, NovuPlugin, NovuPluginOptions } from '../index';

const events = {
	'message.sent': 'messages.sent',
	'message.failed': 'messages.failed',
	'message.delivered': 'messages.delivered',
	'message.seen': 'messages.seen',
	'message.read': 'messages.read',
	'message.unread': 'messages.unread',
	'message.archived': 'messages.archived',
	'message.unarchived': 'messages.unarchived',
	'message.snoozed': 'messages.snoozed',
	'message.unsnoozed': 'messages.unsnoozed',
	'message.deleted': 'messages.deleted',
	'workflow.created': 'workflows.created',
	'workflow.updated': 'workflows.updated',
	'workflow.deleted': 'workflows.deleted',
	'workflow.published': 'workflows.published',
	'preference.updated': 'preferences.updated',
	'email.received': 'emails.received',
} as const;
type Event = keyof typeof events;
const about: Record<Event, string> = {
	'message.sent':
		'Novu handed a message to its provider. Chat providers report a failed send here too: failure says why.',
	'message.failed':
		'A message could not be sent, or bounced. failure says why.',
	'message.delivered': 'The provider says the message arrived.',
	'message.seen': 'A person opened a message.',
	'message.read': 'A person read a message.',
	'message.unread': 'A message was marked as unread.',
	'message.archived': 'A person archived an inbox message.',
	'message.unarchived': 'A person brought an inbox message back.',
	'message.snoozed': 'A person snoozed an inbox message.',
	'message.unsnoozed': 'A snoozed inbox message is back.',
	'message.deleted': 'A message was deleted.',
	'workflow.created': 'A workflow was created.',
	'workflow.updated': 'A workflow was changed.',
	'workflow.deleted': 'A workflow was deleted.',
	'workflow.published': 'A workflow was published to another environment.',
	'preference.updated': 'A person changed which messages they want.',
	'email.received':
		'An email arrived at an address with a webhook route. Holds the sender, subject, text and links to attachments.',
};
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);

const text = z.string().nullish().catch(undefined);
const person = z.object({ address: text, name: text });
const mail = z
	.object({
		from: z.array(person).nullish(),
		to: z.array(person).nullish(),
		subject: text,
		text,
		messageId: text,
		inReplyTo: text,
		attachments: z
			.array(
				z.object({
					filename: text,
					contentType: text,
					size: z.number().nullish(),
					url: text,
				}),
			)
			.nullish(),
	})
	.nullish()
	.catch(undefined);
// The envelope is Novu's own: an evt_ ID, the resource type and the environment. Other apps sign the same way with the same headers.
const incoming = z.object({
	id: z.string().regex(/^evt_/),
	type: z.string(),
	object: z.enum(['message', 'workflow', 'preference', 'email_inbound']),
	timestamp: z.string(),
	environmentId: z.string(),
	data: z.object({
		subscriberId: text,
		error: z.object({ message: text }).nullish().catch(undefined),
		object: z.object({
			_id: maybeId,
			_notificationId: maybeId,
			subscriberId: text,
			workflowId: text,
			templateIdentifier: text,
			stepId: text,
			transactionId: text,
			channel: text,
			providerId: text,
			status: text,
			errorText: text,
			level: text,
			enabled: z.boolean().nullish().catch(undefined),
			workflow: z.object({ identifier: text }).nullish().catch(undefined),
			domain: z.object({ name: text }).nullish().catch(undefined),
			route: z.object({ address: text }).nullish().catch(undefined),
			mail,
		}),
	}),
});
const optionalId = ref.nullish();
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	id: z.string(),
	occurredAt: z.string(),
	environment: z.string(),
	recordId: optionalId,
	notificationId: optionalId,
	subscriberId: text,
	workflowId: text,
	stepId: text,
	transactionId: text,
	channel: text,
	providerId: text,
	status: text,
	failure: text,
	level: text,
	enabled: z.boolean().nullish(),
	address: text,
	mail,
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
		const o = v.data.object;
		return normalized.parse({
			kind,
			id: v.id,
			occurredAt: v.timestamp,
			environment: v.environmentId,
			recordId: o._id,
			notificationId: o._notificationId,
			subscriberId: v.data.subscriberId ?? o.subscriberId,
			workflowId:
				o.workflowId ?? o.templateIdentifier ?? o.workflow?.identifier,
			stepId: o.stepId,
			transactionId: o.transactionId,
			channel: o.channel,
			providerId: o.providerId,
			status: o.status,
			failure: v.data.error?.message ?? o.errorText,
			level: o.level,
			enabled: o.enabled,
			address:
				o.route?.address && o.domain?.name
					? o.route.address + '@' + o.domain.name
					: undefined,
			mail: o.mail,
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

	// Standard Webhooks: base64 HMAC-SHA256 of id.timestamp.body, with the secret after whsec_ as the key. Several signatures can be listed.
	const part = (name: string) =>
		header(headers, 'webhook-' + name) ?? header(headers, 'svix-' + name);
	const id = part('id'),
		time = part('timestamp'),
		given = part('signature');
	const key = Buffer.from(
		secret?.trim().replace(/^whsec_/, '') ?? '',
		'base64',
	);
	if (
		!rawBody ||
		!key.length ||
		!id ||
		!time ||
		!given ||
		!/^\d+$/.test(time) ||
		Math.abs(Date.now() / 1000 - Number(time)) > 300
	)
		return false;
	const wanted = createHmac('sha256', key)
		.update(id + '.' + time + '.' + rawBody)
		.digest();
	return (
		given.split(' ').some((item) => {
			const [version, value] = item.split(',');
			const sent = Buffer.from(value ?? '', 'base64');
			return (
				version === 'v1' &&
				sent.length === wanted.length &&
				timingSafeEqual(sent, wanted)
			);
		}) && !!parse(rawBody)
	);
}
export function match(req: RawWebhookRequest) {
	return Boolean(
		(header(req.headers, 'webhook-signature') ??
			header(req.headers, 'svix-signature')) &&
			parse(req.body),
	);
}
// Requests protectHooks already verified. A slow before hook must not make them look stale.
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(event: Event): CorsairWebhook<NovuContext, Incoming, Payload> {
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
					error: 'Invalid Novu signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Novu event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	messages: {
		sent: receive('message.sent'),
		failed: receive('message.failed'),
		delivered: receive('message.delivered'),
		seen: receive('message.seen'),
		read: receive('message.read'),
		unread: receive('message.unread'),
		archived: receive('message.archived'),
		unarchived: receive('message.unarchived'),
		snoozed: receive('message.snoozed'),
		unsnoozed: receive('message.unsnoozed'),
		deleted: receive('message.deleted'),
	},
	workflows: {
		created: receive('workflow.created'),
		updated: receive('workflow.updated'),
		deleted: receive('workflow.deleted'),
		published: receive('workflow.published'),
	},
	preferences: { updated: receive('preference.updated') },
	emails: { received: receive('email.received') },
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
type Result = BeforeHookResult<NovuContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: NovuContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: NovuContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = NovuPlugin<NovuPluginOptions>['webhookHooks'];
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
								ctx: NovuContext,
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
