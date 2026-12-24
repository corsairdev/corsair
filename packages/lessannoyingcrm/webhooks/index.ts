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
	LessAnnoyingCRMContext,
	LessAnnoyingCRMPlugin,
	LessAnnoyingCRMPluginOptions,
} from '../index';

// A delivery comes from outside, so it has no type until its schema has read it.
type Delivery = unknown;
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([n]) => n.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}
const events = {
	'Contact.Create': 'contact.created',
	'Contact.Update': 'contact.updated',
	'Contact.Delete': 'contact.deleted',
	'Event.Create': 'event.created',
	'Event.Update': 'event.updated',
	'Event.Delete': 'event.deleted',
	'GroupMembership.Create': 'group.contactAdded',
	'GroupMembership.Delete': 'group.contactRemoved',
	'PipelineItemStatus.Create': 'pipelineItem.created',
	'PipelineItemStatus.Update': 'pipelineItem.statusChanged',
	'PipelineItemStatus.Delete': 'pipelineItem.deleted',
	'PublicForm.Submit': 'form.submitted',
} as const;
const descriptions = {
	'Contact.Create': 'A contact or company was created.',
	'Contact.Update': 'A contact or company was changed.',
	'Contact.Delete': 'A contact or company was deleted.',
	'Event.Create': 'A calendar event was created.',
	'Event.Update': 'A calendar event was changed.',
	'Event.Delete': 'A calendar event was deleted.',
	'GroupMembership.Create': 'Contacts were added to a group.',
	'GroupMembership.Delete': 'Contacts were removed from a group.',
	'PipelineItemStatus.Create': 'Pipeline items were created.',
	'PipelineItemStatus.Update': 'Pipeline items moved to another status.',
	'PipelineItemStatus.Delete': 'Pipeline items were deleted.',
	'PublicForm.Submit': 'Someone submitted a public form.',
} as const;
// https://account.lessannoyingcrm.com/api_docs/v2/Advanced/UsingWebhooks
const kinds = Object.keys(events) as (keyof typeof events)[];
const incoming = z.looseObject({
	TriggeringEvent: z.string(),
	UserId: maybeId,
});
const normalized = z.object({
	kind: z.enum(kinds),
	userId: maybeId,
	contactIds: z.array(ref).optional(),
	eventId: maybeId,
	groupId: maybeId,
	pipelineItemIds: z.array(ref).optional(),
	formId: maybeId,
	submissionId: maybeId,
});
const field = (v: Delivery, k: string) =>
	v && typeof v === 'object' ? (v as Record<string, Delivery>)[k] : undefined;
const ids = (rows: Delivery, k: string) =>
	Array.isArray(rows)
		? rows
				.map((r) => field(r, k))
				.filter(
					(x): x is string | number =>
						typeof x === 'string' || typeof x === 'number',
				)
		: undefined;
// The body is Delivery until the schema reads it.
function parse(body: Delivery, _headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		const kind = kinds.find((k) => k === v.TriggeringEvent);
		if (!kind) return;
		return normalized.parse({
			kind,
			userId: v.UserId,
			contactIds:
				ids(v.Contacts, 'ContactId') ??
				(v.ContactId ? [v.ContactId] : undefined),
			eventId: field(v.Event, 'EventId') ?? v.EventId,
			groupId: field(v.Group, 'GroupId'),
			pipelineItemIds:
				ids(v.PipelineItems, 'PipelineItemId') ??
				(Array.isArray(v.PipelineItemIds) ? v.PipelineItemIds : undefined),
			formId: v.PublicFormId,
			submissionId: v.PublicFormSubmissionId,
		});
	} catch {
		return;
	}
}
const signed = (headers: RawWebhookRequest['headers']) =>
	Boolean(header(headers, 'x-hook-signature'));
// Keap and others use the same header, so a setup call must also carry this plugin's own code in its address.
const setupCode = (query: RawWebhookRequest['query']) => {
	const v = query?.lacrm_setup;
	return typeof v === 'string' && /^[\w-]{16,128}$/.test(v) ? v : undefined;
};
const isHandshake = (req: Pick<RawWebhookRequest, 'headers' | 'query'>) =>
	Boolean(
		header(req.headers, 'x-hook-secret') &&
			!signed(req.headers) &&
			setupCode(req.query),
	);
const same = (a: string, b: string) => {
	const x = Buffer.from(a),
		y = Buffer.from(b);
	return x.length === y.length && timingSafeEqual(x, y);
};
// Each webhook has its own key. They are saved together with spaces between, next to a setup code that still waits.
const PENDING = 'setup:';
const saved = (secret: string) => secret.split(/\s+/).filter(Boolean);
const keysOf = (secret: string) =>
	saved(secret).filter((k) => !k.startsWith(PENDING));
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const given = header(request.headers, 'x-hook-signature');
	if (!request.rawBody || !secret || !given || !/^[a-f0-9]{64}$/i.test(given))
		return false;
	const { rawBody } = request;
	return keysOf(secret).some((key) =>
		same(
			given.toLowerCase(),
			createHmac('sha256', key).update(rawBody).digest('hex'),
		),
	);
}
// The setup call. The owner saves "setup:<code>" as the signing key and puts the code in the webhook address,
// so only a caller who knows the code can turn it into a real key, and only once. Keys already saved stay.
const handshake: CorsairWebhook<
	LessAnnoyingCRMContext,
	Record<string, Delivery>,
	{ ready: true }
> = {
	match: isHandshake,
	handler: async (ctx, request) => {
		const key = header(request.headers, 'x-hook-secret'),
			code = setupCode(request.query);
		if (
			!key ||
			key.length > 1024 ||
			/[^!-~]/.test(key) ||
			key.startsWith(PENDING)
		)
			return {
				success: false,
				statusCode: 400,
				error: 'Missing or invalid X-Hook-Secret',
			};
		const all = saved((await ctx.keys?.get_webhook_signature?.()) ?? '');
		const waiting = all.find((k) => code && same(k, PENDING + code));
		if (waiting && ctx.keys?.set_webhook_signature)
			await ctx.keys.set_webhook_signature(
				[...new Set(all.map((k) => (k === waiting ? key : k)))].join(' '),
			);
		else if (!keysOf(all.join(' ')).some((k) => same(k, key)))
			return {
				success: false,
				statusCode: 403,
				error: 'Unknown setup code or signing key',
			};
		return {
			success: true,
			statusCode: 200,
			responseHeaders: { 'X-Hook-Secret': key },
			data: { ready: true },
		};
	},
};

type Kind = keyof typeof events;
type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
export function match(req: RawWebhookRequest) {
	return (
		isHandshake(req) ||
		Boolean(signed(req.headers) && parse(req.body, req.headers))
	);
}
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	kind: Kind,
): CorsairWebhook<LessAnnoyingCRMContext, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body, req.headers)?.kind === kind,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Less Annoying CRM signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== kind)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Less Annoying CRM event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	contact: {
		created: receive('Contact.Create'),
		updated: receive('Contact.Update'),
		deleted: receive('Contact.Delete'),
	},
	event: {
		created: receive('Event.Create'),
		updated: receive('Event.Update'),
		deleted: receive('Event.Delete'),
	},
	group: {
		contactAdded: receive('GroupMembership.Create'),
		contactRemoved: receive('GroupMembership.Delete'),
	},
	pipelineItem: {
		created: receive('PipelineItemStatus.Create'),
		statusChanged: receive('PipelineItemStatus.Update'),
		deleted: receive('PipelineItemStatus.Delete'),
	},
	form: { submitted: receive('PublicForm.Submit') },
	setup: { handshake },
};
// The payload is what a before hook receives. The delivery itself is read by the schema named incoming.
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([kind, path]) => [
		path,
		{
			payload: normalized.extend({ kind: z.literal(kind as Kind) }),
			response: normalized,
			description: descriptions[kind as Kind],
		},
	]),
);
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const p = parse(req.rawBody, req.headers);
		return p ? events[p.kind] : null;
	},
	// The key arrives once, in this setup call, and nothing here can prove who sent it. It is only confirmed when it is the
	// key already saved for the connection. The Corsair SDK saves a first key through webhooks.setup.handshake, which asks for a setup code.
	handshake(request, secret) {
		const key = header(request.headers, 'x-hook-secret');
		if (!key || header(request.headers, 'x-hook-signature')) return null;
		return keysOf(secret).some((k) => same(k, key))
			? { status: 200, headers: { 'x-hook-secret': key } }
			: { status: 403, body: { error: 'Unknown signing key' } };
	},
};
type Result = BeforeHookResult<LessAnnoyingCRMContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: LessAnnoyingCRMContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: LessAnnoyingCRMContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
// Setup calls and pings are answered here and never reach a caller's hook.
export type SafeHooks = {
	[G in Exclude<keyof typeof webhooks, 'setup' | 'system'>]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks =
	LessAnnoyingCRMPlugin<LessAnnoyingCRMPluginOptions>['webhookHooks'];
// A caller's hook only runs for a delivery that passed the signature check, and sees the checked payload.
export function protectHooks(hooks: SafeHooks | undefined): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => {
					const before = (hook as SafeHook | undefined)?.before;
					if (!before) return [action, hook];
					return [
						action,
						{
							...(hook as SafeHook),
							async before(
								ctx: LessAnnoyingCRMContext,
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
											headers: { ...request.headers },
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
