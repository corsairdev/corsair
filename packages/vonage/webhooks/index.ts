// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.
// The provider leaves plugin-specific properties and customer-defined data open. Keep their values intact.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { VonageContext, VonagePluginOptions } from '../index';
export const events = {
	inbound: 'events.inbound',
	delivery: 'events.delivery',
	message: 'events.message',
	voice: 'events.voice',
	verification: 'events.verification',
} as const;
type Event = keyof typeof events;
const ref = z.string().optional().catch(undefined);
const eventSchema = z.object({
	event_type: z.enum(Object.keys(events) as Event[]),
	messageId: ref,
	to: ref,
	from: ref,
	data: ref,
	concatRef: ref,
	concatPart: ref,
	concatTotal: ref,
	errorCode: ref,
	sender: ref,
	text: ref,
	message: z.record(z.string(), z.unknown()).optional(),
	status: ref,
	callId: ref,
	conversationId: ref,
	recordingId: ref,
	requestId: ref,
});
function form(data: unknown) {
	if (typeof data === 'string') {
		if (data.startsWith('{')) {
			try {
				const x = JSON.parse(data);
				if (
					x &&
					typeof x === 'object' &&
					Object.values(x).every((v) => typeof v === 'string')
				)
					return x as Record<string, string>;
			} catch {
				return;
			}
			return;
		}
		const p = new URLSearchParams(data);
		if (new Set(p.keys()).size !== p.size) return;
		return Object.fromEntries(p);
	}
	if (data && typeof data === 'object') return data as Record<string, string>;
}

function parse(data: unknown) {
	let x;
	try {
		x =
			typeof data === 'string' && data.trimStart().startsWith('{')
				? JSON.parse(data)
				: typeof data === 'object'
					? data
					: form(data);
	} catch {
		return;
	}
	if (!x || typeof x !== 'object') return;
	const event_type =
		x.sig && x.messageId
			? x.status
				? 'delivery'
				: 'inbound'
			: x.message_uuid
				? 'message'
				: x.request_id
					? 'verification'
					: x.uuid || x.conversation_uuid || x.recording_uuid
						? 'voice'
						: undefined;
	const incoming =
		event_type === 'inbound' || (event_type === 'message' && !x.status);
	return eventSchema.safeParse({
		event_type,
		to: x.to,
		from: x.from ?? x.msisdn,
		data: incoming ? x.data : undefined,
		concatRef: x['concat-ref'],
		concatPart: x['concat-part'],
		concatTotal: x['concat-total'],
		errorCode: x['err-code'],
		messageId: x.message_uuid ?? x.messageId,
		status: x.status,
		callId: x.uuid,
		conversationId: x.conversation_uuid,
		recordingId: x.recording_uuid,
		requestId: x.request_id,
		sender: incoming ? (x.msisdn ?? x.from) : undefined,
		text: incoming ? x.text : undefined,
		message: incoming
			? Object.fromEntries(
					Object.entries(x).filter(([field]) => field !== 'sig'),
				)
			: undefined,
	}).data;
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const val = matches[0]?.[1];
	return matches.length === 1 && typeof val === 'string' ? val : undefined;
}
export function match(request: RawWebhookRequest) {
	if (!parse(request.body)) return false;
	if (form(request.body)?.sig) return true;
	const token = header(request.headers, 'authorization')?.match(
		/^Bearer [\w-]+\.([\w-]+)\.[\w-]+$/i,
	)?.[1];
	if (!token || token.length > 8192) return false;
	try {
		return (
			JSON.parse(Buffer.from(token, 'base64url').toString()).iss === 'Vonage'
		);
	} catch {
		return false;
	}
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	if (!secret?.trim() || !rawBody || !parse(rawBody)) return false;
	if (header(headers, 'content-type')?.startsWith('application/json')) {
		const token = header(headers, 'authorization')?.match(
			/^Bearer ([\w-]+\.[\w-]+\.[\w-]{43})$/i,
		)?.[1];
		if (!token) return false;
		const [a, b, sig] = token.split('.');
		if (!a || !b || !sig) return false;
		try {
			if (
				!timingSafeEqual(
					createHmac('sha256', secret)
						.update(a + '.' + b)
						.digest(),
					Buffer.from(sig, 'base64url'),
				)
			)
				return false;
			const claims = JSON.parse(Buffer.from(b, 'base64url').toString());
			const now = Date.now() / 1000;
			return (
				JSON.parse(Buffer.from(a, 'base64url').toString()).alg === 'HS256' &&
				claims.iss === 'Vonage' &&
				Number.isFinite(claims.iat) &&
				Math.abs(now - claims.iat) <= 300 &&
				(claims.exp === undefined || claims.exp > now) &&
				claims.payload_hash ===
					createHash('sha256').update(rawBody).digest('hex')
			);
		} catch {
			return false;
		}
	}
	if (
		!secret?.trim() ||
		!rawBody ||
		!parse(rawBody) ||
		!header(headers, 'content-type')?.startsWith(
			'application/x-www-form-urlencoded',
		)
	)
		return false;
	const values = form(rawBody);
	if (
		!values ||
		!values.sig ||
		!values.timestamp ||
		Math.abs(Date.now() / 1000 - Number(values.timestamp)) > 300 ||
		!/^\d+$/.test(values.timestamp) ||
		!/^[a-f0-9]{64}$/i.test(values.sig)
	)
		return false;
	const message = Object.keys(values)
		.filter((k) => k !== 'sig')
		.sort()
		.map((k) => '&' + k + '=' + values[k]!.replace(/[&=]/g, '_'))
		.join('');
	return timingSafeEqual(
		createHmac('sha256', secret).update(message).digest(),
		Buffer.from(values.sig, 'hex'),
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const payload = parse(req.rawBody);
		return payload ? events[payload.event_type] : null;
	},
};
function receive(
	event: Event,
): CorsairWebhook<VonageContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.event_type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Vonage signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.event_type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Vonage event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	events: {
		inbound: receive('inbound'),
		delivery: receive('delivery'),
		message: receive('message'),
		voice: receive('voice'),
		verification: receive('verification'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload:
				event === 'message'
					? z.looseObject({
							message_uuid: z.string(),
							from: z.string().optional(),
						})
					: event === 'voice'
						? z.looseObject({
								uuid: z.string().optional(),
								conversation_uuid: z.string().optional(),
								recording_uuid: z.string().optional(),
							})
						: event === 'verification'
							? z.looseObject({ request_id: z.string() })
							: z.looseObject({
									messageId: z.string(),
									sig: z.string(),
									timestamp: z.string(),
								}),
			response: eventSchema,
			description: 'Vonage ' + event + ' notification.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = VonagePluginOptions['webhookHooks'];
export function protectHooks(hooks: Hooks): Hooks {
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
							async before(ctx: VonageContext, request: WebhookRequest) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(request.rawBody ?? request.payload);
									if (
										payload &&
										events[payload.event_type] === group + '.' + action
									) {
										const next = await before(ctx, {
											headers: request.headers,
											query: request.query,
											payload,
										});
										return { ...next, args: request };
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
