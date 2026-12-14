import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { HeymarketContext } from '../index';

const routing = z.string().regex(/^[a-z0-9][a-z0-9_-]{0,127}$/i);
const credentials = z.object({ token: z.string().min(1), routingId: routing });

export function matchHeymarketTenant(
	request: Pick<RawWebhookRequest, 'query'>,
) {
	const result = routing.safeParse(request.query?.routing_id);
	return result.success
		? { linkType: 'webhook_routing_id', externalId: result.data }
		: null;
}

export function matchesHeymarket(request: RawWebhookRequest) {
	const body = readBodyRecord(request);
	return Boolean(
		matchHeymarketTenant(request) && Object.hasOwn(events, String(body?.type)),
	);
}

// Expose stable IDs and delivery state. The authenticated API supplies message content.
const eventData = z.object({
	id: z.number().nullish(),
	super: z.number().nullish(),
	inbox: z.number().nullish(),
	team_id: z.number().nullish(),
	assigned: z.number().nullish(),
	hidden: z.boolean().nullish(),
	list_id: z.number().nullish(),
	count: z.number().nullish(),
	date: z.iso.datetime({ offset: true }).nullish(),
	hour_start: z.iso.datetime({ offset: true }).nullish(),
	hour_end: z.iso.datetime({ offset: true }).nullish(),
	status: z
		.enum([
			'active',
			'closed',
			'pending',
			'sent',
			'received',
			'delivered',
			'failed',
			'undelivered',
			'dropped',
			'bounce',
		])
		.optional()
		.catch(undefined),
	channel: z
		.enum(['sms', 'email', 'whatsapp', 'facebook', 'instagram'])
		.optional()
		.catch(undefined),
	conversation: z
		.object({
			id: z.number().nullish(),
			inbox: z.number().nullish(),
			assigned: z.number().nullish(),
		})
		.nullish(),
});
const assignment = z
	.object({
		strategy: z.enum(['next_in_line', 'load_balance']),
		automatic: z.boolean(),
		pool_size: z.int().nonnegative(),
	})
	.optional();

function event<T extends string>(type: T) {
	const schema = z.object({
		type: z.literal(type),
		id: z.uuid(),
		event_data: eventData,
		assignment,
	});
	const handler: CorsairWebhook<
		HeymarketContext,
		unknown,
		z.output<typeof schema>
	> = {
		match: (req) => readBodyRecord(req)?.type === type,
		handler: async (ctx, req) => {
			const payload = req.payload as Record<string, unknown> | undefined;
			if (!req.hubVerified) {
				const auth = credentials.safeParse(JSON.parse(ctx.key || '{}'));
				const token = payload?.token;
				const route = matchHeymarketTenant(req);
				if (
					!auth.success ||
					route?.externalId !== auth.data.routingId ||
					typeof token !== 'string'
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Heymarket webhook token or routing ID.',
					};
				const expected = Buffer.from(auth.data.token);
				const actual = Buffer.from(token);
				if (
					actual.length !== expected.length ||
					!timingSafeEqual(actual, expected)
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Heymarket webhook token.',
					};
			}
			const checked = schema.safeParse(payload);
			if (!checked.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Heymarket webhook payload.',
				};
			return { success: true, data: checked.data };
		},
	};
	return { handler, schema };
}
const events = {
	message_sent: event('message_sent'),
	message_recieved: event('message_recieved'),
	message_failed: event('message_failed'),
	chat_reassigned: event('chat_reassigned'),
	chat_closed: event('chat_closed'),
	chat_opened: event('chat_opened'),
	chat_pending: event('chat_pending'),
	chat_transferred: event('chat_transferred'),
	target_opt_out: event('target_opt_out'),
	target_opt_in: event('target_opt_in'),
	target_double_opt_in: event('target_double_opt_in'),
	target_double_opt_restricted: event('target_double_opt_restricted'),
	incoming_call: event('incoming_call'),
	private_comment_created: event('private_comment_created'),
	'list.member_added': event('list.member_added'),
	'list.member_removed': event('list.member_removed'),
};
export const webhooks = {
	events: {
		messageSent: events['message_sent'].handler,
		messageReceived: events['message_recieved'].handler,
		messageFailed: events['message_failed'].handler,
		chatReassigned: events['chat_reassigned'].handler,
		chatClosed: events['chat_closed'].handler,
		chatOpened: events['chat_opened'].handler,
		chatPending: events['chat_pending'].handler,
		chatTransferred: events['chat_transferred'].handler,
		targetOptOut: events['target_opt_out'].handler,
		targetOptIn: events['target_opt_in'].handler,
		targetDoubleOptIn: events['target_double_opt_in'].handler,
		targetDoubleOptRestricted: events['target_double_opt_restricted'].handler,
		incomingCall: events['incoming_call'].handler,
		privateCommentCreated: events['private_comment_created'].handler,
		listMemberAdded: events['list.member_added'].handler,
		listMemberRemoved: events['list.member_removed'].handler,
	},
};
export const webhookSchemas = {
	'events.messageSent': { response: events['message_sent'].schema },
	'events.messageReceived': { response: events['message_recieved'].schema },
	'events.messageFailed': { response: events['message_failed'].schema },
	'events.chatReassigned': { response: events['chat_reassigned'].schema },
	'events.chatClosed': { response: events['chat_closed'].schema },
	'events.chatOpened': { response: events['chat_opened'].schema },
	'events.chatPending': { response: events['chat_pending'].schema },
	'events.chatTransferred': { response: events['chat_transferred'].schema },
	'events.targetOptOut': { response: events['target_opt_out'].schema },
	'events.targetOptIn': { response: events['target_opt_in'].schema },
	'events.targetDoubleOptIn': {
		response: events['target_double_opt_in'].schema,
	},
	'events.targetDoubleOptRestricted': {
		response: events['target_double_opt_restricted'].schema,
	},
	'events.incomingCall': { response: events['incoming_call'].schema },
	'events.privateCommentCreated': {
		response: events['private_comment_created'].schema,
	},
	'events.listMemberAdded': { response: events['list.member_added'].schema },
	'events.listMemberRemoved': {
		response: events['list.member_removed'].schema,
	},
};
