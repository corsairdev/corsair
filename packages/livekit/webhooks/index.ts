// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { LiveKitContext, LiveKitPluginOptions } from '../index';
export const events = {
	room_started: 'events.roomStarted',
	room_finished: 'events.roomFinished',
	participant_joined: 'events.participantJoined',
	participant_left: 'events.participantLeft',
	participant_connection_aborted: 'events.participantConnectionAborted',
	track_published: 'events.trackPublished',
	track_unpublished: 'events.trackUnpublished',
	egress_started: 'events.egressStarted',
	egress_updated: 'events.egressUpdated',
	egress_ended: 'events.egressEnded',
	ingress_started: 'events.ingressStarted',
	ingress_ended: 'events.ingressEnded',
	agent_job_pending: 'events.agentJobPending',
	agent_job_started: 'events.agentJobStarted',
	agent_job_ended: 'events.agentJobEnded',
} as const;
type Event = keyof typeof events;
const ref = z
	.string()
	.regex(/^[A-Za-z0-9_-]{1,150}$/)
	.optional()
	.catch(undefined);
const eventSchema = z.object({
	event_type: z.enum(Object.keys(events) as Event[]),
	eventId: ref,
	roomSid: ref,
	participantSid: ref,
	trackSid: ref,
	egressId: ref,
	ingressId: ref,
});
function parse(body: unknown) {
	try {
		const x = typeof body === 'string' ? JSON.parse(body) : body;
		return eventSchema.safeParse({
			event_type: x?.event,
			eventId: x?.id,
			roomSid: x?.room?.sid,
			participantSid: x?.participant?.sid,
			trackSid: x?.track?.sid,
			egressId: x?.egressInfo?.egressId,
			ingressId: x?.ingressInfo?.ingressId,
		}).data;
	} catch {
		return undefined;
	}
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const val = matches[0]?.[1];
	return matches.length === 1 && typeof val === 'string' ? val : undefined;
}
export function match(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, 'authorization') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	if (!secret?.trim() || !rawBody || !parse(rawBody)) return false;
	const token = header(headers, 'authorization')?.replace(/^Bearer /i, '');
	if (!token || token.length > 8192) return false;
	const [a, b, sig, ...rest] = token.split('.');
	if (!a || !b || !sig || rest.length || !/^[\w-]{43}$/.test(sig)) return false;
	try {
		const digest = createHmac('sha256', secret)
			.update(a + '.' + b)
			.digest();
		if (!timingSafeEqual(digest, Buffer.from(sig, 'base64url'))) return false;
		const claims = JSON.parse(Buffer.from(b, 'base64url').toString());
		const now = Math.floor(Date.now() / 1000);
		return (
			JSON.parse(Buffer.from(a, 'base64url').toString()).alg === 'HS256' &&
			typeof claims.iss === 'string' &&
			!!claims.iss &&
			Number.isFinite(claims.exp) &&
			claims.exp > now &&
			(claims.nbf === undefined ||
				(Number.isFinite(claims.nbf) && claims.nbf <= now + 5)) &&
			claims.sha256 === createHash('sha256').update(rawBody).digest('base64')
		);
	} catch {
		return false;
	}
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
): CorsairWebhook<LiveKitContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.event_type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid LiveKit signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.event_type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid LiveKit event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	events: {
		roomStarted: receive('room_started'),
		roomFinished: receive('room_finished'),
		participantJoined: receive('participant_joined'),
		participantLeft: receive('participant_left'),
		participantConnectionAborted: receive('participant_connection_aborted'),
		trackPublished: receive('track_published'),
		trackUnpublished: receive('track_unpublished'),
		egressStarted: receive('egress_started'),
		egressUpdated: receive('egress_updated'),
		egressEnded: receive('egress_ended'),
		ingressStarted: receive('ingress_started'),
		ingressEnded: receive('ingress_ended'),
		agentJobPending: receive('agent_job_pending'),
		agentJobStarted: receive('agent_job_started'),
		agentJobEnded: receive('agent_job_ended'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: z.looseObject({
				event: z.literal(event),
				id: z.string().optional(),
				room: z.looseObject({}).optional(),
				participant: z.looseObject({}).optional(),
				egressInfo: z.looseObject({}).optional(),
				ingressInfo: z.looseObject({}).optional(),
				track: z.looseObject({}).optional(),
			}),
			response: eventSchema,
			description: 'LiveKit ' + event + ' notification.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = LiveKitPluginOptions['webhookHooks'];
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
							async before(ctx: LiveKitContext, request: WebhookRequest) {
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
