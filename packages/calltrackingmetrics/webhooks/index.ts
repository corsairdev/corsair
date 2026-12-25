import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { send, sendRaw } from '../client';

import type {
	CallTrackingMetricsContext,
	CallTrackingMetricsPlugin,
	CallTrackingMetricsPluginOptions,
} from '../index';

const events = {
	inbound: 'call.inbound',
	outbound: 'call.outbound',
	msg_inbound: 'text.inbound',
	msg_outbound: 'text.outbound',
	form: 'form.submitted',
} as const;
type Event = keyof typeof events;
const about: Record<Event, string> = {
	inbound: 'Someone called a tracking number. It comes when the call is over.',
	outbound:
		'Someone in the account made a call. It comes when the call is over.',
	msg_inbound: 'A text message came in.',
	msg_outbound: 'A text message was sent.',
	form: 'Someone sent a web form.',
};
const ref = z.union([z.number(), z.string()]);
const maybeId = ref.nullish().catch(undefined);

// The record calls.get returns. It grows with the features of the account.
const incoming = z.looseObject({
	id: ref,
	direction: z.string(),
	sid: maybeId,
	account_id: maybeId,
	status: maybeId,
	unix_time: maybeId,
	duration: maybeId,
	talk_time: maybeId,
	tracking_number_id: maybeId,
	tracking_number_sid: maybeId,
	agent_id: maybeId,
	source_id: maybeId,
});
const optionalId = ref.nullish();
const normalized = z.object({
	kind: z.enum(Object.keys(events) as Event[]),
	id: z.string(),
	sid: optionalId,
	accountId: optionalId,
	status: optionalId,
	startedAt: optionalId,
	durationSeconds: optionalId,
	talkSeconds: optionalId,
	trackingNumberId: optionalId,
	agentId: optionalId,
	sourceId: optionalId,
});

type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;
// JSON may arrive raw from the receiver or already decoded by the SDK.
function parse(body: unknown, _headers?: RawWebhookRequest['headers']) {
	try {
		const v = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (!Object.hasOwn(events, v.direction)) return;
		const kind = v.direction as Event;
		return normalized.parse({
			kind,
			id: String(v.id),
			sid: v.sid,
			accountId: v.account_id,
			status: v.status,
			startedAt: v.unix_time,
			durationSeconds: v.duration,
			talkSeconds: v.talk_time,
			trackingNumberId: v.tracking_number_sid ?? v.tracking_number_id,
			agentId: v.agent_id,
			sourceId: v.source_id,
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

	// https://calltrackingmetrics.zendesk.com/hc/en-us/articles/6021057338125-Webhooks-API-Integration
	// Neither the form of the time nor how it changes for a retry is documented, so its age is not checked.
	const time = header(headers, 'x-ctm-time'),
		given = Buffer.from(
			header(headers, 'x-ctm-signature')?.trim() ?? '',
			'base64',
		);
	if (!rawBody || !time || !secret || given.length !== 20) return false;
	return timingSafeEqual(
		given,
		createHmac('sha1', secret)
			.update(time + rawBody)
			.digest(),
	);
}
export function match(req: RawWebhookRequest) {
	return Boolean(header(req.headers, 'x-ctm-signature') && parse(req.body));
}
// Requests protectHooks already verified. A slow before hook must not make them look stale.
const transformed = new WeakMap<WebhookRequest, Payload>();
function receive(
	event: Event,
): CorsairWebhook<CallTrackingMetricsContext, Incoming, Payload> {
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
					error: 'Invalid CallTrackingMetrics signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid CallTrackingMetrics event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	call: { inbound: receive('inbound'), outbound: receive('outbound') },
	text: { inbound: receive('msg_inbound'), outbound: receive('msg_outbound') },
	form: { submitted: receive('form') },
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
// One webhook fires at one moment. At the end of a call, chat or form its record is complete.
const positions = ['end', 'inbound_text', 'outbound_text'];
// The saved ID says which account and address the webhooks were made for. After a reconnect to another company the same numbers can be someone else's.
const mark = (accountId: string, target: string) =>
	accountId +
	':' +
	createHash('sha256').update(target).digest('hex').slice(0, 16) +
	':';
const idsFor = (accountId: string, vendorId?: string) =>
	vendorId?.startsWith(accountId + ':')
		? vendorId.split(':')[2]!.split(',').filter(Boolean)
		: [];
const made = z.looseObject({
	webhook: z.looseObject({ id: ref, position: z.string() }),
});
// The reference shows no reply for reading one webhook. Lists and changes wrap it in different ways, so both are read.
const hook = z.looseObject({ weburl: z.string(), position: z.string() });
const saved = z.union([
	hook,
	z.looseObject({ webhook: hook }).transform((reply) => reply.webhook),
]);
const gone = (e: unknown) => {
	if (e instanceof ApiError && e.status === 404) return null;
	throw e;
};
async function removeAll(key: string, ids: string[]) {
	for (const webhook_id of ids)
		await send(key, 'webhooks.remove', { webhook_id }).catch(gone);
}
// null when it is gone, undefined when the reply is not a webhook
async function read(key: string, webhook_id: string) {
	const reply = await sendRaw(key, 'webhooks.get', { webhook_id }).catch(gone);
	return reply === null ? null : saved.safeParse(reply).data;
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const p = parse(req.rawBody);
		return p ? events[p.kind] : null;
	},
	async subscribe(ctx: { key: string }, { target, current }) {
		const { secretKey, accountId } = JSON.parse(ctx.key) as {
			secretKey: string;
			accountId: string;
		};
		const old = idsFor(accountId, current?.vendorId);
		// Someone can change a webhook at the vendor, so both its address and its moment have to be right.
		const found = await Promise.all(
			old.map(async (id) => ({ id, hook: await read(ctx.key, id) })),
		);
		const kept = positions.map(
			(position) =>
				found.find(
					({ hook }) => hook?.weburl === target && hook.position === position,
				)?.id,
		);
		const fresh: string[] = [];
		try {
			for (const [i, position] of positions.entries()) {
				if (kept[i]) continue;
				const { webhook } = made.parse(
					await sendRaw(ctx.key, 'webhooks.create', {
						body: {
							name: 'Corsair ' + position,
							weburl: target,
							position,
							hooktype: 'call',
						},
					}),
				);
				fresh.push((kept[i] = String(webhook.id)));
				if (webhook.position !== position)
					throw new Error(
						'CallTrackingMetrics made a webhook for another moment than ' +
							position +
							'.',
					);
			}
			// Still inside, so a failure here takes the new ones down and the next try starts clean.
			const was = current?.vendorId.split(':')[1];
			await removeAll(
				ctx.key,
				found
					.filter(
						({ id, hook }) =>
							!kept.includes(id) &&
							hook &&
							mark(accountId, hook.weburl).split(':')[1] === was,
					)
					.map(({ id }) => id),
			);
		} catch (e) {
			await Promise.allSettled(fresh.map((id) => removeAll(ctx.key, [id])));
			throw e;
		}
		// CallTrackingMetrics signs with the secret key of the account.
		return {
			vendorId: mark(accountId, target) + kept.join(','),
			secret: secretKey,
		};
	},
	async unsubscribe(ctx: { key: string }, { vendorId }) {
		const { accountId } = JSON.parse(ctx.key) as { accountId: string };
		for (const id of idsFor(accountId, vendorId)) {
			const hook = await read(ctx.key, id);
			if (hook === null) continue;
			// Only an address that is still ours. When the reply can't be read, nothing is deleted on a guess.
			if (!hook)
				throw new Error(
					'CallTrackingMetrics returned a webhook that could not be read, so it was not removed.',
				);
			if (vendorId.startsWith(mark(accountId, hook.weburl)))
				await removeAll(ctx.key, [id]);
		}
	},
};
type Result = BeforeHookResult<
	CallTrackingMetricsContext,
	WebhookRequest<Payload>
>;
type SafeHook = {
	before?: (
		ctx: CallTrackingMetricsContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: CallTrackingMetricsContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks =
	CallTrackingMetricsPlugin<CallTrackingMetricsPluginOptions>['webhookHooks'];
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
								ctx: CallTrackingMetricsContext,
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
