import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { send, sendRaw } from '../client';

import type {
	KarbonContext,
	KarbonPlugin,
	KarbonPluginOptions,
} from '../index';

const events = {
	Contact: 'contact.changed',
	Organization: 'organization.changed',
	ClientGroup: 'clientGroup.changed',
	WorkItem: 'workItem.changed',
	Note: 'note.changed',
	NoteComment: 'noteComment.changed',
	User: 'user.inviteAccepted',
	Invoice: 'invoice.changed',
	Estimate: 'estimate.changed',
	CustomFieldValue: 'customFieldValue.changed',
} as const;
type Event = keyof typeof events;
const aliases: Record<string, Event> = {
	Work: 'WorkItem',
	EstimateSummary: 'Estimate',
};
const about: Record<Event, string> = {
	Contact: 'A contact (a Person in Karbon) was added, changed or deleted.',
	Organization: 'An organization was added, changed or deleted.',
	ClientGroup: 'A client group was added, changed or deleted.',
	WorkItem: 'A work item was added, changed or deleted.',
	Note: 'A note was added, changed or deleted.',
	NoteComment:
		'A comment on a note was added, changed or deleted. parentKey is the note.',
	User: 'A person accepted their invitation to Karbon.',
	Invoice:
		'An invoice left draft, changed status, or had a payment recorded or removed. action is its status, such as AwaitingPayment or Paid.',
	Estimate:
		'The budget of a work item changed. id is the work item, for estimates.list.',
	CustomFieldValue:
		'A custom field value of a client was set or changed. id is the custom field and clientKey the client.',
};
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);

// https://developers.karbonhq.com/guides/webhooks/ writes the time as TimeStamp in one place and Timestamp in others.
const incoming = z.looseObject({
	ResourcePermaKey: z.string().min(1),
	ResourceType: z.string(),
	ActionType: z.string().nullish(),
	Timestamp: z.string().nullish(),
	TimeStamp: z.string().nullish(),
	ClientKey: maybeId,
	ClientType: maybeId,
	ParentEntityKey: maybeId,
	ParentEntityType: maybeId,
});
const optionalId = ref.nullish();
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	id: z.string(),
	action: z.string().nullish(),
	sentAt: z.string().nullish(),
	clientKey: optionalId,
	clientType: optionalId,
	parentKey: optionalId,
	parentType: optionalId,
});

type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
// JSON may arrive raw from the receiver or already decoded by the SDK.
function parse(body: unknown, _headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		const kind = (
			Object.hasOwn(aliases, v.ResourceType)
				? aliases[v.ResourceType]
				: v.ResourceType
		) as Event;
		if (!Object.hasOwn(events, kind)) return;
		return normalized.parse({
			kind,
			id: v.ResourcePermaKey,
			action: v.ActionType,
			sentAt: v.Timestamp ?? v.TimeStamp,
			clientKey: v.ClientKey,
			clientType: v.ClientType,
			parentKey: v.ParentEntityKey,
			parentType: v.ParentEntityType,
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

	const given = /^[a-f0-9]{64}$/i.exec(header(headers, 'signature') ?? '')?.[0];
	if (!rawBody || !given || !secret?.trim()) return false;
	return timingSafeEqual(
		Buffer.from(given, 'hex'),
		createHmac('sha256', secret).update(rawBody).digest(),
	);
}
export function match(req: RawWebhookRequest) {
	return Boolean(header(req.headers, 'signature') && parse(req.body));
}
// Requests protectHooks already verified. A slow before hook must not make them look stale.
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<KarbonContext, Incoming, Payload> {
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
					error: 'Invalid Karbon signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Karbon event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	contact: { changed: receive('Contact') },
	organization: { changed: receive('Organization') },
	clientGroup: { changed: receive('ClientGroup') },
	workItem: { changed: receive('WorkItem') },
	note: { changed: receive('Note') },
	noteComment: { changed: receive('NoteComment') },
	user: { inviteAccepted: receive('User') },
	invoice: { changed: receive('Invoice') },
	estimate: { changed: receive('Estimate') },
	customFieldValue: { changed: receive('CustomFieldValue') },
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
const types = [
	'Contact',
	'CustomField',
	'Work',
	'Note',
	'User',
	'Invoice',
	'EstimateSummary',
];
const subscription = z.looseObject({
	TargetUrl: z.string(),
	WebhookTypes: z.array(z.string()).nullish(),
});
// Karbon gives a webhook no ID. This one says which address it was made for.
const ours = (url: string) =>
	'Multi:' + createHash('sha256').update(url).digest('hex').slice(0, 24);
const gone = (e: Error) => {
	if (e instanceof ApiError && e.status === 404) return null;
	throw e;
};
async function multi(key: string) {
	const found = await sendRaw(key, 'webhookSubscriptions.get', {
		WebhookType: 'Multi',
	}).catch(gone);
	return found == null ? null : subscription.parse(found);
}
async function dropMulti(key: string) {
	await send(key, 'webhookSubscriptions.remove', {
		WebhookType: 'Multi',
	}).catch(gone);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const p = parse(req.rawBody);
		return p ? events[p.kind] : null;
	},
	// Karbon allows one webhook for several types per API application, at the name Multi.
	async subscribe(ctx: { key: string }, { target, secret, current }) {
		const found = await multi(ctx.key);
		if (found) {
			const mine = current?.vendorId === ours(found.TargetUrl);
			if (found.TargetUrl !== target && !mine)
				throw new WebhookSubscribeError(
					'limit',
					undefined,
					'Another tool already uses the one Karbon webhook for several types on this API application.',
				);
			// Kept while it works. Without a saved record nobody knows its signing key, so it is made again.
			if (mine && found.TargetUrl === target) {
				const have = found.WebhookTypes ?? [];
				if (types.some((type) => !have.includes(type)))
					await send(ctx.key, 'webhookSubscriptions.setTypes', {
						body: { WebhookTypes: [...new Set([...have, ...types])] },
					});
				return { vendorId: ours(target) };
			}
			await dropMulti(ctx.key);
		}
		await send(ctx.key, 'webhookSubscriptions.create', {
			body: { TargetUrl: target, WebhookTypes: types, SigningKey: secret },
		});
		return { vendorId: ours(target) };
	},
	async unsubscribe(ctx: { key: string }, { vendorId }) {
		// Another tool may hold the place by now, so the address has to match.
		const found = await multi(ctx.key);
		if (found && ours(found.TargetUrl) === vendorId) await dropMulti(ctx.key);
	},
};
type Result = BeforeHookResult<KarbonContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: KarbonContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: KarbonContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = KarbonPlugin<KarbonPluginOptions>['webhookHooks'];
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
								ctx: KarbonContext,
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
