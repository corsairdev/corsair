import { createHmac, timingSafeEqual } from 'node:crypto';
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
import { parse as parseJson, send } from '../client';
import type { LoftyContext, LoftyPlugin, LoftyPluginOptions } from '../index';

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
	agent: 'agent.updated',
	lead: 'lead.changed',
	activity: 'lead.activity',
	alert: 'listingAlert.changed',
	transaction: 'transaction.changed',
	call: 'call.created',
	email: 'email.created',
	text: 'text.created',
	note: 'note.changed',
	task: 'task.changed',
	appointment: 'appointment.changed',
	stage: 'lead.stageChanged',
	showing: 'showing.changed',
} as const;
const descriptions = {
	agent: 'An agent was created or changed.',
	lead: 'Leads were created, updated or deleted.',
	activity: 'Leads were active on the website.',
	alert: 'A listing alert changed.',
	transaction: 'Transactions were created, updated or deleted.',
	call: 'Calls were made or logged. Read one with communications.getCall and its timelineId.',
	email:
		'Emails were sent, received or logged. Read one with communications.getEmail and its timelineId.',
	text: 'Texts were sent, received or logged. Read one with communications.getText and its timelineId.',
	note: 'Notes were created, updated or deleted.',
	task: 'Tasks were created, updated, finished or deleted.',
	appointment: 'Appointments were created, updated, finished or deleted.',
	stage: 'Leads moved to another pipeline stage.',
	showing: 'Showings were created, changed or cancelled, or got feedback.',
} as const;

// Lofty names the event type by number: https://developer.lofty.com/concepts/webhooks
const kinds = Object.keys(events) as (keyof typeof events)[];
const incoming = z.looseObject({ teamId: ref, listId: z.number().int() });
const change = z.object({
	action: z.string(),
	id: maybeId,
	leadId: maybeId,
	timelineId: maybeId,
	agentId: maybeId,
	feedbackId: maybeId,
	listingId: maybeId,
	updateTime: maybeId,
	status: z.string().optional(),
	previousStatus: z.string().optional(),
	oldStage: z.string().optional(),
	newStage: z.string().optional(),
});
const normalized = z.object({
	kind: z.enum(kinds),
	deliveryId: z.string().optional(),
	teamId: ref,
	changes: z.array(change),
});
const idFields = [
	'transactionId',
	'callId',
	'emailId',
	'textId',
	'noteId',
	'taskId',
	'apptId',
	'alertId',
	'id',
] as const;
const text = (v: Delivery) => (typeof v === 'string' ? v : undefined);
// The body is Delivery until the schema reads it.
function parse(body: Delivery, headers?: RawWebhookRequest['headers']) {
	try {
		// Ids are 64-bit, so they are read as text when a number can't hold them.
		const raw = typeof body === 'string' ? parseJson(body) : body;
		const { teamId, listId, ...actions } = incoming.parse(raw);
		const kind = kinds[listId - 1];
		if (!kind) return;
		const changes = Object.entries(actions).flatMap(([action, value]) =>
			(Array.isArray(value) ? value : [value]).map((item) => {
				// A listing alert is a plain number. Every other change is an object.
				if (typeof item === 'number' || typeof item === 'string')
					return { action, id: item };
				const row =
					item && typeof item === 'object'
						? (item as Record<string, Delivery>)
						: {};
				const info =
					row.changeInfo && typeof row.changeInfo === 'object'
						? (row.changeInfo as Record<string, Delivery>)
						: {};
				return {
					action,
					id: row[idFields.find((f) => row[f] != null) ?? 'id'],
					leadId: row.leadId,
					timelineId: row.timelineId,
					agentId: row.agentId ?? row.agentUserId ?? row.userId,
					feedbackId: row.feedbackId,
					listingId: row.listingId,
					updateTime: row.updateTime,
					status: text(row.status),
					previousStatus: text(row.previousStatus),
					oldStage: text(info.oldstage),
					newStage: text(info.newstage),
				};
			}),
		);
		return normalized.parse({
			kind,
			deliveryId: headers && header(headers, 'webhook-id'),
			teamId,
			changes,
		});
	} catch {
		return;
	}
}
// A ping can come without the Lofty header. Its id then starts with probe-.
const signed = (headers: RawWebhookRequest['headers']) =>
	Boolean(
		header(headers, 'webhook-signature') &&
			(header(headers, 'lofty-webhook-id') ||
				header(headers, 'webhook-id')?.startsWith('probe-')),
	);
// Standard Webhooks. Each event type has its own subscription and secret, so any stored secret may match.
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { headers, rawBody } = request;
	const id = header(headers, 'webhook-id'),
		time = header(headers, 'webhook-timestamp');
	if (
		!rawBody ||
		!secret ||
		!id ||
		!time ||
		!/^\d+$/.test(time) ||
		Math.abs(Date.now() / 1000 - Number(time)) > 300
	)
		return false;
	const given = (header(headers, 'webhook-signature') ?? '')
		.split(' ')
		.filter((s) => s.startsWith('v1,'))
		.map((s) => Buffer.from(s.slice(3), 'base64'));
	// A saved secret may start with the id of its webhook and a colon.
	return secret
		.split(/\s+/)
		.filter(Boolean)
		.some((one) => {
			const key = Buffer.from(
				one.replace(/^\d+:/, '').replace(/^whsec_/, ''),
				'base64',
			);
			if (key.length < 16) return false;
			const digest = createHmac('sha256', key)
				.update(id + '.' + time + '.' + rawBody)
				.digest();
			return given.some(
				(g) => g.length === digest.length && timingSafeEqual(g, digest),
			);
		});
}
// Lofty sends a signed ping to a webhook it switched off. A 2xx answer switches it on again.
function isPing(req: RawWebhookRequest) {
	if (!signed(req.headers)) return false;
	try {
		return (
			(typeof req.body === 'string' ? JSON.parse(req.body) : req.body)
				?.eventType === 'ping'
		);
	} catch {
		return false;
	}
}
const ping: CorsairWebhook<
	LoftyContext,
	Record<string, Delivery>,
	{ ready: true }
> = {
	match: isPing,
	handler: async (ctx, request) =>
		request.hubVerified === true || verify(request, ctx.key)
			? { success: true, statusCode: 200, data: { ready: true } }
			: { success: false, statusCode: 401, error: 'Invalid Lofty signature' },
};
const record = z.looseObject({
	subscribeId: ref,
	listId: z.number(),
	callbackUrl: z.string(),
});
const owned = async (key: string, target: string) =>
	z
		.array(record)
		.parse(await send(key, 'webhookSubscriptions.list', {}))
		.filter((h) => h.callbackUrl === target);
async function remove(key: string, subscribeId: string | number) {
	try {
		await send(key, 'webhookSubscriptions.delete', { subscribeId });
	} catch (e) {
		if (!(e instanceof ApiError && e.status === 404)) throw e;
	}
}
async function allowed<T>(run: () => Promise<T>) {
	try {
		return await run();
	} catch (e) {
		if (e instanceof ApiError && e.status === 403)
			throw new WebhookSubscribeError('missing_scope', 'Webhooks');
		if (e instanceof ApiError && /WEBHOOK_EXCEED_LIMIT/.test(e.message))
			throw new WebhookSubscribeError('limit');
		throw e;
	}
}

type Kind = keyof typeof events;
type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
export function match(req: RawWebhookRequest) {
	return (
		isPing(req) || Boolean(signed(req.headers) && parse(req.body, req.headers))
	);
}
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(kind: Kind): CorsairWebhook<LoftyContext, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body, req.headers)?.kind === kind,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Lofty signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== kind)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Lofty event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	agent: { updated: receive('agent') },
	lead: {
		changed: receive('lead'),
		activity: receive('activity'),
		stageChanged: receive('stage'),
	},
	listingAlert: { changed: receive('alert') },
	transaction: { changed: receive('transaction') },
	call: { created: receive('call') },
	email: { created: receive('email') },
	text: { created: receive('text') },
	note: { changed: receive('note') },
	task: { changed: receive('task') },
	appointment: { changed: receive('appointment') },
	showing: { changed: receive('showing') },
	system: { ping },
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
	// Hub relays this answer, so a paused webhook also comes back there.
	handshake(request, secret) {
		if (!isPing({ headers: request.headers, body: request.rawBody }))
			return null;
		return verify(request, secret)
			? { status: 200, body: { ok: true } }
			: { status: 401, body: { error: 'Invalid Lofty signature' } };
	},
	async subscribe(ctx: { key: string }, { target, current, secret }) {
		return allowed(async () => {
			const have = await owned(ctx.key, target);
			const mine = (current?.vendorId ?? '').split(',').filter(Boolean);
			// Webhooks that work are kept, and only the missing types are made. With no saved secrets, none of them can be checked.
			const kept =
				secret && current
					? have.filter((h) => mine.includes(String(h.subscribeId)))
					: [];
			const missing = kinds
				.map((_, i) => i + 1)
				.filter((listId) => !kept.some((h) => h.listId === listId));
			// Others at this address come from a try whose secrets were never saved, so nothing can check what they send. They go first, since
			// Lofty limits how many there can be. A failed cleanup waits for the next run.
			const swept = await Promise.allSettled(
				have
					.filter((h) => !kept.includes(h))
					.map((h) => remove(ctx.key, h.subscribeId)),
			);
			const made: { id: string; secret: string }[] = [];
			try {
				for (const listId of missing) {
					const r = z
						.looseObject({ subscribeId: ref, secret: z.string().min(1) })
						.parse(
							await send(ctx.key, 'webhookSubscriptions.create', {
								body: { listId, callbackUrl: target, permissionMode: 1 },
							}),
						);
					made.push({ id: String(r.subscribeId), secret: r.secret });
				}
			} catch (e) {
				await Promise.allSettled(made.map((m) => remove(ctx.key, m.id)));
				// The limit may only be reached because old ones could not be removed. That passes, so it is not reported as the limit.
				if (swept.some((r) => r.status === 'rejected'))
					throw new Error(
						'Lofty did not remove the old webhooks at this address. Try again later.',
					);
				throw e;
			}
			const vendorId = [
				...kept.map((h) => String(h.subscribeId)),
				...made.map((m) => m.id),
			].join(',');
			// Lofty shows a secret once, so the saved ones stay, apart from those of webhooks that are gone.
			const saved = kept.length
				? secret
						.split(/\s+/)
						.filter(
							(s) =>
								s &&
								(!/^\d+:/.test(s) ||
									kept.some((h) => s.startsWith(h.subscribeId + ':'))),
						)
				: [];
			return made.length
				? {
						vendorId,
						secret: [...saved, ...made.map((m) => m.id + ':' + m.secret)].join(
							' ',
						),
					}
				: { vendorId };
		});
	},
	async unsubscribe(ctx: { key: string }, { vendorId }) {
		await allowed(async () => {
			for (const id of vendorId.split(',').filter(Boolean))
				await remove(ctx.key, id);
		});
	},
};
type Result = BeforeHookResult<LoftyContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: LoftyContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: LoftyContext,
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
type Hooks = LoftyPlugin<LoftyPluginOptions>['webhookHooks'];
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
								ctx: LoftyContext,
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
