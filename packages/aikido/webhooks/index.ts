import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { AikidoContext, AikidoPluginOptions } from '../index';
import { events } from './events';
import { subscribe, unsubscribe } from './subscribe';

type Event = keyof typeof events;
const id = z.union([z.int(), z.string().min(1)]);
const delivery = z.looseObject({
	event_type: z.enum(Object.keys(events) as Event[]),
	created_at: z.int(),
	dispatched_at: z.int(),
	workspace_id: id,
	payload: z
		.looseObject({
			issue_id: id.optional(),
			issue_group_id: id.optional(),
			scan_id: id.optional(),
			app_id: id.optional(),
			assessment_id: id.optional(),
			task_id: id.optional(),
			id: id.optional(),
		})
		.nullish(),
});
const reference = z.object({
	workspace_id: id,
	event_type: delivery.shape.event_type,
	created_at: z.int(),
	dispatched_at: z.int(),
	resourceId: id.optional(),
	issue_id: id.optional(),
	issue_group_id: id.optional(),
	scan_id: id.optional(),
	app_id: id.optional(),
	event_id: id.optional(),
	assessment_id: id.optional(),
	task_id: id.optional(),
	id: id.optional(),
});
// Core supplies parsed JSON for matching and the original text for signature verification.
function parse(body: unknown) {
	try {
		const { payload, ...envelope } = delivery.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		// Zen uses eventId and service.id. Keep those references without
		// passing request, user or instance details to hooks.
		const zen = envelope.event_type.startsWith('zen.')
			? z
					.object({
						eventId: id.optional(),
						service: z.object({ id }).optional(),
					})
					.safeParse(payload).data
			: undefined;
		const appId = payload?.app_id ?? zen?.service?.id ?? envelope.app_id;
		const eventId = payload?.event_id ?? zen?.eventId ?? envelope.event_id;
		const data = reference.parse({
			...payload,
			...envelope,
			app_id: appId,
			event_id: eventId,
			resourceId:
				payload?.issue_id ??
				payload?.issue_group_id ??
				payload?.scan_id ??
				appId ??
				eventId ??
				payload?.assessment_id ??
				payload?.task_id ??
				payload?.id,
		});
		return { action: events[data.event_type], data };
	} catch {
		return;
	}
}
function signature(headers: RawWebhookRequest['headers']) {
	const found = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'x-aikido-webhook-signature',
	);
	const value = found[0]?.[1];
	if (
		found.length === 1 &&
		typeof value === 'string' &&
		/^[a-f0-9]{64}$/i.test(value)
	)
		return value;
}
export function match(req: RawWebhookRequest) {
	return Boolean(signature(req.headers) && parse(req.body));
}
// A verified before hook may run longer than the dispatch window. Recheck
// the MAC in the handler and use the original clock only for this request.
const arrivals = new WeakMap<object, number>();
function verify(
	req: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
	now = Date.now(),
) {
	const signed = signature(req.headers);
	if (!signed || !secret?.trim() || !req.rawBody) return false;
	const wanted = createHmac('sha256', secret)
		.update(req.rawBody, 'utf8')
		.digest();
	if (!timingSafeEqual(wanted, Buffer.from(signed, 'hex'))) {
		// The published verifier signs the compact serialization of the parsed event.
		try {
			const compact = JSON.stringify(JSON.parse(req.rawBody));
			const canonical = createHmac('sha256', secret)
				.update(compact, 'utf8')
				.digest();
			if (!timingSafeEqual(canonical, Buffer.from(signed, 'hex'))) return false;
		} catch {
			return false;
		}
	}
	const event = parse(req.rawBody);
	return (
		!!event && Math.abs(Math.floor(now / 1000) - event.data.dispatched_at) <= 30
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName: (req) => parse(req.rawBody)?.action ?? null,
	subscribe,
	unsubscribe,
};
function receive(
	event: Event,
): CorsairWebhook<
	AikidoContext,
	z.input<typeof reference>,
	z.output<typeof reference>
> {
	return {
		match: (req) => parse(req.body)?.action === events[event],
		handler: async (ctx, req) => {
			const received = arrivals.get(req);
			arrivals.delete(req);
			if (req.hubVerified !== true && !verify(req, ctx.key, received))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Aikido signature',
				};
			const parsed = parse(req.rawBody ?? req.payload);
			if (!parsed || parsed.action !== events[event])
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Aikido event',
				};
			return { success: true, data: parsed.data };
		},
	};
}
export const webhooks = {
	issues: {
		openCreated: receive('issue.open.created'),
		openCreatedOpenSource: receive('issue.open.created.open_source'),
		openCreatedSast: receive('issue.open.created.sast'),
		snoozed: receive('issue.snoozed'),
		ignoredManual: receive('issue.ignored.manual'),
		closed: receive('issue.closed'),
		slaBreached: receive('issue.sla.breached'),
		unignored: receive('issue.unignored'),
		unignoredManual: receive('issue.unignored.manual'),
		severityChangedManual: receive('issue.severity.changed.manual'),
	},
	ci: {
		gateFailed: receive('ci.gate.failed'),
		gatePassed: receive('ci.gate.passed'),
	},
	zen: {
		attack: receive('zen.attack'),
		attackWave: receive('zen.attack_wave'),
		outboundDiscovered: receive('zen.outbound.discovered'),
	},
	scans: {
		imageFinished: receive('scan.image.finished'),
		domainFinished: receive('scan.domain.finished'),
	},
	configuration: { issueDetected: receive('configuration_issue.detected') },
	inbox: { issuesRequestCreated: receive('inbox.issues.request.created') },
	pentest: {
		running: receive('pentest.running'),
		paused: receive('pentest.paused'),
		finished: receive('pentest.finished'),
		failed: receive('pentest.failed'),
		cancelled: receive('pentest.cancelled'),
	},
	tasks: { trackingCreationFailed: receive('task_tracking.creation.failed') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, name]) => [
		name,
		{
			payload: delivery,
			response: reference,
			description:
				'Aikido ' +
				event +
				' with workspace ID, resource references and timestamps.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = AikidoPluginOptions['webhookHooks'];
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
							async before(ctx: AikidoContext, request: WebhookRequest) {
								const received = Date.now();
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(request.rawBody ?? request.payload);
									if (payload && payload.action === group + '.' + action) {
										const result = await before(ctx, {
											...request,
											payload: payload.data,
										});
										if (
											result.continue !== false &&
											request.hubVerified !== true &&
											result.args.rawBody === request.rawBody
										)
											arrivals.set(result.args, received);
										return result;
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
