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
import { readWebhooks, send } from '../client';
import type {
	SendblueContext,
	SendbluePlugin,
	SendbluePluginOptions,
} from '../index';

// https://docs.sendblue.com/getting-started/webhooks/
const events = {
	receive: 'messages.received',
	outbound: 'messages.statusChanged',
	typing_indicator: 'typing.changed',
	call_log: 'calls.logged',
	inbound_call: 'calls.received',
	'contact_profile.completed': 'profiles.updated',
	'contact_profile.failed': 'profiles.updateFailed',
} as const;
type Event = keyof typeof events;

const text = z.string().nullish().catch(undefined);
const count = z.number().nullish().catch(undefined);
const flag = z.boolean().nullish().catch(undefined);
const target = z
	.object({ message_handle: text, part_index: count })
	.nullish()
	.catch(undefined);
const incoming = z.object({
	event_type: text,
	event_id: text,
	is_outbound: flag,
	is_typing: flag,
	message_handle: text,
	message_type: text,
	content: text,
	media_url: text,
	status: text,
	service: text,
	number: text,
	from_number: text,
	to_number: text,
	sendblue_number: text,
	group_id: text,
	group_display_name: text,
	participants: z.array(z.string()).nullish().catch(undefined),
	reply_to: target,
	is_reaction: flag,
	reaction_type: text,
	reaction_removed: flag,
	reaction_target_message_handle: text,
	location: z
		.object({
			latitude: count,
			longitude: count,
			accuracy: count,
			altitude: count,
			timestamp: text,
			duration: text,
		})
		.nullish()
		.catch(undefined),
	opted_out: flag,
	error_code: z.union([z.string(), z.number()]).nullish().catch(undefined),
	error_key: text,
	date_sent: text,
	date_updated: text,
	timestamp: text,
	call_id: text,
	direction: text,
	duration: count,
	answered: flag,
	disposition: text,
	forwarded_to: text,
	recording_url: text,
	transcript: text,
	created_at: text,
	ended_at: text,
	voicemail: z
		.object({ recording_url: text, duration: count, transcript: text })
		.nullish()
		.catch(undefined),
	request_id: text,
	profile: z
		.object({
			firstName: text,
			lastName: text,
			displayName: text,
			hasPhoto: flag,
			sharingEnabled: flag,
		})
		.nullish()
		.catch(undefined),
	requested_at: text,
	observed_at: text,
});
const normalized = z.object({
	kind: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The same when Sendblue sends the event again. Typing events have none. */
	deliveryId: text,
	/** Phone number of the other person. */
	number: text,
	/** Your Sendblue number. */
	sendblueNumber: text,
	status: text,
	/** Short code of the rule or fault, when something failed. */
	errorCode: z.union([z.string(), z.number()]).nullish(),
	message: z
		.object({
			/** Use it in reply_to, messages.react and messages.get. */
			handle: text,
			type: text,
			text,
			mediaUrl: text,
			service: text,
			from: text,
			to: text,
			groupId: text,
			groupName: text,
			participants: z.array(z.string()).nullish(),
			replyToHandle: text,
			reaction: z
				.object({ type: text, removed: flag, messageHandle: text })
				.optional(),
			location: z
				.object({
					latitude: count,
					longitude: count,
					accuracy: count,
					altitude: count,
					timestamp: text,
					duration: text,
				})
				.nullish(),
			optedOut: flag,
			sentAt: text,
			updatedAt: text,
		})
		.optional(),
	typing: z.boolean().optional(),
	call: z
		.object({
			id: text,
			direction: text,
			answered: flag,
			disposition: text,
			/** Seconds. */
			duration: count,
			forwardedTo: text,
			recordingUrl: text,
			transcript: text,
			voicemail: z
				.object({ recordingUrl: text, duration: count, transcript: text })
				.optional(),
			startedAt: text,
			endedAt: text,
		})
		.optional(),
	profile: z
		.object({
			requestId: text,
			firstName: text,
			lastName: text,
			displayName: text,
			hasPhoto: flag,
			sharingEnabled: flag,
			requestedAt: text,
			observedAt: text,
		})
		.optional(),
});

// Messages and typing carry no event name, so a field only they have tells them apart.
function kindOf(value: z.output<typeof incoming>): Event | undefined {
	if (value.event_type)
		return Object.hasOwn(events, value.event_type)
			? (value.event_type as Event)
			: undefined;
	if (typeof value.is_typing === 'boolean') return 'typing_indicator';
	if (typeof value.is_outbound === 'boolean' && value.message_handle)
		return value.is_outbound ? 'outbound' : 'receive';
	return undefined;
}
// Sendblue sends an empty text where a field does not apply.
const filled = (value: string | null | undefined) => value || undefined;

const descriptions: Record<Event, string> = {
	receive: 'Someone sent you a message, a reaction or a location.',
	outbound: 'A message you sent changed status, such as delivered or failed.',
	typing_indicator: 'Someone started or stopped typing.',
	call_log: 'A call placed from the dashboard ended.',
	inbound_call: 'A call to one of your lines ended, answered or missed.',
	'contact_profile.completed': 'A new name and photo of a line is in place.',
	'contact_profile.failed': 'A change to the name and photo of a line failed.',
};
type Payload = z.output<typeof normalized>;
type Incoming = z.input<typeof incoming>;

function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const value = matches[0]?.[1];
	return matches.length === 1 && typeof value === 'string' ? value : undefined;
}

// A delivery is untrusted input until this schema accepts it.
function parse(
	body: unknown,
	headers: RawWebhookRequest['headers'] = {},
): Payload | undefined {
	try {
		const value = incoming.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		const kind = kindOf(value);
		if (!kind) return undefined;
		if (kind === 'typing_indicator')
			return normalized.parse({
				kind,
				number: value.number,
				sendblueNumber: value.from_number,
				typing: value.is_typing,
				deliveryId: undefined,
			});
		if (kind === 'receive' || kind === 'outbound')
			return normalized.parse({
				kind,
				// One message reports several statuses, so the status is part of the ID.
				deliveryId:
					kind === 'receive'
						? value.message_handle
						: value.message_handle + ':' + value.status,
				number:
					value.number ??
					value[kind === 'receive' ? 'from_number' : 'to_number'],
				sendblueNumber:
					filled(value.sendblue_number) ??
					value[kind === 'receive' ? 'to_number' : 'from_number'],
				status: value.status,
				errorCode: value.error_key ?? value.error_code,
				message: {
					handle: value.message_handle,
					type: value.message_type,
					text: value.content,
					mediaUrl: filled(value.media_url),
					service: value.service,
					from: value.from_number,
					to: value.to_number,
					groupId: filled(value.group_id),
					groupName: value.group_display_name,
					participants: value.participants,
					replyToHandle: value.reply_to?.message_handle,
					reaction: value.is_reaction
						? {
								type: value.reaction_type,
								removed: value.reaction_removed,
								messageHandle: value.reaction_target_message_handle,
							}
						: undefined,
					location: value.location,
					optedOut: value.opted_out,
					sentAt: value.date_sent,
					updatedAt: value.date_updated,
				},
			});
		if (kind === 'call_log' || kind === 'inbound_call') {
			const out = kind === 'call_log';
			return normalized.parse({
				kind,
				deliveryId: value.event_id ?? value.call_id,
				number: out ? value.to_number : value.from_number,
				sendblueNumber: out ? value.from_number : value.to_number,
				status: value.status,
				call: {
					id: value.call_id,
					direction: value.direction,
					answered: value.answered,
					disposition: value.disposition,
					duration: value.duration,
					forwardedTo: value.forwarded_to,
					recordingUrl: value.recording_url,
					transcript: value.transcript,
					voicemail: value.voicemail
						? {
								recordingUrl: value.voicemail.recording_url,
								duration: value.voicemail.duration,
								transcript: value.voicemail.transcript,
							}
						: undefined,
					startedAt: value.created_at,
					endedAt: value.ended_at,
				},
			});
		}
		return normalized.parse({
			kind,
			deliveryId: value.event_id,
			sendblueNumber: value.from_number,
			status: value.status,
			errorCode: value.error_code,
			profile: {
				...value.profile,
				requestId: value.request_id,
				requestedAt: value.requested_at,
				observedAt: value.observed_at,
			},
		});
	} catch {
		return undefined;
	}
}

type Signed = { headers: RawWebhookRequest['headers']; rawBody?: string };
function verify({ headers, rawBody }: Signed, secret: string) {
	const parts = new Map(
		(header(headers, 'x-sendblue-signature') ?? '').split(',').map((part) => {
			const at = part.indexOf('=');
			return [part.slice(0, at).trim(), part.slice(at + 1).trim()] as const;
		}),
	);
	const time = parts.get('t') ?? '';
	const signature = parts.get('v1') ?? '';
	if (!rawBody || !secret?.trim() || !/^\d{1,12}$/.test(time)) return false;
	// Sendblue advises a five-minute window.
	if (Math.abs(Date.now() / 1000 - Number(time)) > 300) return false;
	return (
		/^[a-f0-9]{64}$/i.test(signature) &&
		timingSafeEqual(
			Buffer.from(signature, 'hex'),
			createHmac('sha256', secret)
				.update(time + '.' + rawBody)
				.digest(),
		)
	);
}

export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'x-sendblue-signature') && parse(req.body, req.headers),
	);
}

// A before hook works on the parsed event. Its result travels to the handler here.
const transformed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<SendblueContext, Incoming, Payload> {
	return {
		match: (req) => match(req) && parse(req.body, req.headers)?.kind === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Sendblue signature',
				};
			const data = transformed.has(request)
				? normalized.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload, request.headers);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Sendblue event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	messages: {
		received: receive('receive'),
		statusChanged: receive('outbound'),
	},
	typing: {
		changed: receive('typing_indicator'),
	},
	calls: {
		logged: receive('call_log'),
		received: receive('inbound_call'),
	},
	profiles: {
		updated: receive('contact_profile.completed'),
		updateFailed: receive('contact_profile.failed'),
	},
};

// A before hook receives the event as this plugin reads it, not the raw delivery.
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: normalized.extend({ kind: z.literal(event as Event) }),
			response: normalized.extend({ kind: z.literal(event as Event) }),
			description: descriptions[event as Event],
		},
	]),
);

const wanted = [
	'receive',
	'outbound',
	'typing_indicator',
	'call_log',
	'inbound_call',
	'contact_profile',
] as const;
const entry = z.union([
	z.string().transform((url) => ({
		url,
		secret: undefined,
		sendblue_numbers: undefined,
	})),
	z.object({
		url: z.string(),
		secret: z.string().nullish(),
		sendblue_numbers: z.array(z.string()).nullish(),
	}),
]);
const listed = z.object({
	webhooks: z.object({
		...(Object.fromEntries(
			wanted.map((type) => [type, z.array(entry).nullish()]),
		) as Record<
			(typeof wanted)[number],
			z.ZodOptional<z.ZodNullable<z.ZodArray<typeof entry>>>
		>),
		signingMode: z.string().nullish(),
	}),
});

// Each webhook is an address under an event type. Hub's address is this connection's alone.
async function at(key: string, url: string) {
	const { webhooks: all } = listed.parse(await readWebhooks(key));
	const entries = wanted.flatMap((type) => {
		const found = all[type]?.find((item) => item.url === url);
		if (!found) return [];
		return [
			{ type, secret: found.secret, some: !!found.sendblue_numbers?.length },
		];
	});
	return { entries, legacy: all.signingMode === 'legacy' };
}

async function drop(key: string, url: string, type: string) {
	try {
		await send(key, 'webhooks.remove', { webhooks: [url], type });
	} catch (error) {
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	}
}

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const event = parse(request.rawBody, request.headers);
		return event ? events[event.kind] : null;
	},
	async subscribe(ctx: { key: string }, { target, secret, current }) {
		const { entries: mine, legacy } = await at(ctx.key, target);
		// Sendblue does not document what this mode signs, so its events could all be refused here.
		if (legacy)
			throw new WebhookSubscribeError(
				'not_supported',
				undefined,
				'This Sendblue account signs webhooks in the legacy format, which cannot be checked here. Ask Sendblue to switch the account to raw-body signing.',
			);
		for (const type of wanted) {
			const now = mine.find((item) => item.type === type);
			if (now?.secret === secret && !now.some) continue;
			// Signed with another secret or limited to some lines. An address can't be there twice.
			if (now) await drop(ctx.key, target, type);
			await send(ctx.key, 'webhooks.create', {
				webhooks: [{ url: target, secret }],
				type,
			});
		}
		if (current?.vendorId && current.vendorId !== target)
			for (const { type } of (await at(ctx.key, current.vendorId)).entries)
				await drop(ctx.key, current.vendorId, type);
		return { vendorId: target };
	},
	async unsubscribe(ctx: { key: string }, { vendorId }) {
		for (const { type } of (await at(ctx.key, vendorId)).entries)
			await drop(ctx.key, vendorId, type);
	},
};

type Result = BeforeHookResult<SendblueContext, WebhookRequest<Payload>>;
type SafeHook = {
	before?: (
		ctx: SendblueContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: SendblueContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: SafeHook;
	};
};
type Hooks = SendbluePlugin<SendbluePluginOptions>['webhookHooks'];

/** Runs a caller's hooks on verified, parsed events only. */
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
								ctx: SendblueContext,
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
