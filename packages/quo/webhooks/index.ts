import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { QuoContext, QuoPluginOptions } from '../index';
export const events = {
	'message.received': 'message.received',
	'message.delivered': 'message.delivered',
	'message.failed': 'message.failed',
	'message.undelivered': 'message.undelivered',
	'call.ringing': 'call.ringing',
	'call.menu.selected': 'call.menuSelected',
	'call.answered': 'call.answered',
	'call.completed': 'call.completed',
	'call.forwarded': 'call.forwarded',
	'call.missed': 'call.missed',
	'call.recording.completed': 'call.recordingCompleted',
	'call.summary.completed': 'call.summaryCompleted',
	'call.transcript.completed': 'call.transcriptCompleted',
	'call.voicemail.completed': 'call.voicemailCompleted',
	'call.ended': 'call.ended',
	'contact.updated': 'contact.updated',
	'contact.deleted': 'contact.deleted',
	'contact.note.created': 'contact.noteCreated',
	'contact.note.updated': 'contact.noteUpdated',
	'task.created': 'task.created',
	'task.updated': 'task.updated',
	'task.deleted': 'task.deleted',
	'task.completed': 'task.completed',
	'task.reopened': 'task.reopened',
	'task.assigned': 'task.assigned',
	'task.unassigned': 'task.unassigned',
	'task.overdue': 'task.overdue',
	'task.linked': 'task.linked',
	'task.unlinked': 'task.unlinked',
	'task.duedate.updated': 'task.duedateUpdated',
	'task.duedate.removed': 'task.duedateRemoved',
} as const;
type Event = keyof typeof events;
const eventSchema = z.object({
	id: z.string().min(1).max(256),
	createdAt: z.string().min(1),
	type: z.enum([
		'message.received',
		'message.delivered',
		'message.failed',
		'message.undelivered',
		'call.ringing',
		'call.menu.selected',
		'call.answered',
		'call.completed',
		'call.forwarded',
		'call.missed',
		'call.recording.completed',
		'call.summary.completed',
		'call.transcript.completed',
		'call.voicemail.completed',
		'call.ended',
		'contact.updated',
		'contact.deleted',
		'contact.note.created',
		'contact.note.updated',
		'task.created',
		'task.updated',
		'task.deleted',
		'task.completed',
		'task.reopened',
		'task.assigned',
		'task.unassigned',
		'task.overdue',
		'task.linked',
		'task.unlinked',
		'task.duedate.updated',
		'task.duedate.removed',
	]),
});
// Deliveries can be raw JSON or untrusted objects. Only this parser knows their shape.
function parse(body: unknown) {
	try {
		const parsed = eventSchema.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return parsed.success ? parsed.data : undefined;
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
		header(request.headers, 'webhook-signature') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const supplied = header(headers, 'webhook-signature');
	if (!secret?.trim() || !supplied || !rawBody || !parse(rawBody)) return false;
	const timestamp = header(headers, 'webhook-timestamp');
	const messageId = header(headers, 'webhook-id');
	if (
		!timestamp ||
		!/^\d{10}$/.test(timestamp) ||
		Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp)) > 300 ||
		!messageId ||
		messageId.length > 256 ||
		!/^[-_a-zA-Z0-9]+$/.test(messageId) ||
		supplied.length > 1024
	)
		return false;
	const encoded = /^whsec_([A-Za-z0-9+/]+={0,2})$/.exec(secret)?.[1];
	if (!encoded) return false;
	const decoded = Buffer.from(encoded, 'base64');
	if (
		!decoded.length ||
		decoded.toString('base64').replace(/=+$/, '') !== encoded.replace(/=+$/, '')
	)
		return false;
	const expected = createHmac('sha256', decoded)
		.update(messageId + '.' + timestamp + '.')
		.update(rawBody)
		.digest();
	return supplied.split(/\s+/).some((candidate) => {
		const raw = /^v1,([a-zA-Z0-9+/]{43}=)$/.exec(candidate)?.[1];
		if (!raw) return false;
		const bytes = Buffer.from(raw, 'base64');
		return (
			bytes.length === expected.length &&
			bytes.toString('base64') === raw &&
			timingSafeEqual(expected, bytes)
		);
	});
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const payload = parse(req.rawBody);
		return payload ? events[payload.type] : null;
	},
};
type Notification = z.output<typeof eventSchema>;
// Only the wrapper below can supply a transformed event. A caller-supplied
// payload must never override a signed body.
const transformed = new WeakMap<WebhookRequest, Notification>();
function receive(
	event: Event,
): CorsairWebhook<QuoContext, Notification, Notification> {
	return {
		match: (request) => parse(request.body)?.type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Quo signature',
				};
			const data = transformed.has(request)
				? eventSchema.safeParse(transformed.get(request)).data
				: parse(request.rawBody ?? request.payload);
			transformed.delete(request);
			if (!data || data.type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Quo event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	message: {
		received: receive('message.received'),
		delivered: receive('message.delivered'),
		failed: receive('message.failed'),
		undelivered: receive('message.undelivered'),
	},
	call: {
		ringing: receive('call.ringing'),
		menuSelected: receive('call.menu.selected'),
		answered: receive('call.answered'),
		completed: receive('call.completed'),
		forwarded: receive('call.forwarded'),
		missed: receive('call.missed'),
		recordingCompleted: receive('call.recording.completed'),
		summaryCompleted: receive('call.summary.completed'),
		transcriptCompleted: receive('call.transcript.completed'),
		voicemailCompleted: receive('call.voicemail.completed'),
		ended: receive('call.ended'),
	},
	contact: {
		updated: receive('contact.updated'),
		deleted: receive('contact.deleted'),
		noteCreated: receive('contact.note.created'),
		noteUpdated: receive('contact.note.updated'),
	},
	task: {
		created: receive('task.created'),
		updated: receive('task.updated'),
		deleted: receive('task.deleted'),
		completed: receive('task.completed'),
		reopened: receive('task.reopened'),
		assigned: receive('task.assigned'),
		unassigned: receive('task.unassigned'),
		overdue: receive('task.overdue'),
		linked: receive('task.linked'),
		unlinked: receive('task.unlinked'),
		duedateUpdated: receive('task.duedate.updated'),
		duedateRemoved: receive('task.duedate.removed'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: eventSchema,
			response: eventSchema,
			description:
				'Quo ' + event + ' notification with sensitive fields omitted.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = QuoPluginOptions['webhookHooks'];
export function protectHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	// Each wrapper keeps the original group and action keys. Object.entries
	// loses that relationship between the hook name and its payload.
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
							async before(ctx: QuoContext, request: WebhookRequest) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(request.rawBody ?? request.payload);
									if (
										payload &&
										events[payload.type] === group + '.' + action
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
