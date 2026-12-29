// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { KnockContext, KnockPluginOptions } from '../index';
export const events = {
	'message.sent': 'events.messageSent',
	'message.delivered': 'events.messageDelivered',
	'message.delivery_attempted': 'events.messageDeliveryAttempted',
	'message.undelivered': 'events.messageUndelivered',
	'message.bounced': 'events.messageBounced',
	'message.complaint': 'events.messageComplaint',
	'message.seen': 'events.messageSeen',
	'message.unseen': 'events.messageUnseen',
	'message.read': 'events.messageRead',
	'message.unread': 'events.messageUnread',
	'message.archived': 'events.messageArchived',
	'message.unarchived': 'events.messageUnarchived',
	'message.interacted': 'events.messageInteracted',
	'message.link_clicked': 'events.messageLinkClicked',
	'workflow_recipient_run.started': 'events.workflowRecipientRunStarted',
	'workflow_recipient_run.completed': 'events.workflowRecipientRunCompleted',
	'workflow_recipient_run.error': 'events.workflowRecipientRunError',
	'commits.promoted': 'events.commitsPromoted',
	'branch.created': 'events.branchCreated',
	'branch.deleted': 'events.branchDeleted',
	'branch.rebased': 'events.branchRebased',
	'audience.updated': 'events.audienceUpdated',
	'audience.committed': 'events.audienceCommitted',
	'audience.archived': 'events.audienceArchived',
	'broadcast.archived': 'events.broadcastArchived',
	'broadcast.unarchived': 'events.broadcastUnarchived',
	'email_layout.updated': 'events.emailLayoutUpdated',
	'email_layout.committed': 'events.emailLayoutCommitted',
	'email_layout.archived': 'events.emailLayoutArchived',
	'email_layout.unarchived': 'events.emailLayoutUnarchived',
	'goal.updated': 'events.goalUpdated',
	'goal.archived': 'events.goalArchived',
	'guide.updated': 'events.guideUpdated',
	'guide.committed': 'events.guideCommitted',
	'guide.archived': 'events.guideArchived',
	'guide.unarchived': 'events.guideUnarchived',
	'message_type.updated': 'events.messageTypeUpdated',
	'message_type.committed': 'events.messageTypeCommitted',
	'message_type.archived': 'events.messageTypeArchived',
	'message_type.unarchived': 'events.messageTypeUnarchived',
	'partial.updated': 'events.partialUpdated',
	'partial.committed': 'events.partialCommitted',
	'partial.archived': 'events.partialArchived',
	'partial.unarchived': 'events.partialUnarchived',
	'reusable_request.updated': 'events.reusableRequestUpdated',
	'reusable_request.committed': 'events.reusableRequestCommitted',
	'reusable_request.archived': 'events.reusableRequestArchived',
	'reusable_request.unarchived': 'events.reusableRequestUnarchived',
	'translation.updated': 'events.translationUpdated',
	'translation.committed': 'events.translationCommitted',
	'translation.archived': 'events.translationArchived',
	'translation.unarchived': 'events.translationUnarchived',
	'workflow.updated': 'events.workflowUpdated',
	'workflow.committed': 'events.workflowCommitted',
	'workflow.archived': 'events.workflowArchived',
	'workflow.unarchived': 'events.workflowUnarchived',
} as const;
type Event = keyof typeof events;
const opaque = z.string().min(1).max(512).optional().catch(undefined);
const eventSchema = z.object({
	event_type: z.enum(Object.keys(events) as Event[]),
	messageId: opaque,
	workflowRunId: opaque,
	resourceId: opaque,
	key: opaque,
	branch: opaque,
	commitId: opaque,
});
function parse(body: unknown) {
	try {
		const x = typeof body === 'string' ? JSON.parse(body) : body;
		const data = x?.data;
		return eventSchema.safeParse({
			event_type: x?.type,
			resourceId: data?.id,
			key: data?.key,
			branch: data?.branch?.slug ?? data?.branch_slug ?? data?.slug,
			commitId: x?.event_data?.commit_id,
			messageId:
				data?.message_id ??
				data?.message?.id ??
				(x?.type?.startsWith('message.') ? data?.id : undefined),
			workflowRunId:
				data?.source?.workflow_run_id ??
				data?.workflow_run_id ??
				data?.workflow_run?.id,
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
		header(request.headers, 'x-knock-signature') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const sig = header(headers, 'x-knock-signature');
	if (!secret?.trim() || !rawBody || !sig || !parse(rawBody)) return false;
	const match = /^t=(\d{13}),s=([A-Za-z0-9+/]{43}=)$/.exec(sig);
	if (!match?.[2] || Math.abs(Date.now() - Number(match[1])) > 300000)
		return false;
	return timingSafeEqual(
		createHmac('sha256', secret)
			.update(match[1] + '.' + rawBody)
			.digest(),
		Buffer.from(match[2], 'base64'),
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
): CorsairWebhook<KnockContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.event_type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Knock signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.event_type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Knock event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	events: {
		messageSent: receive('message.sent'),
		messageDelivered: receive('message.delivered'),
		messageDeliveryAttempted: receive('message.delivery_attempted'),
		messageUndelivered: receive('message.undelivered'),
		messageBounced: receive('message.bounced'),
		messageComplaint: receive('message.complaint'),
		messageSeen: receive('message.seen'),
		messageUnseen: receive('message.unseen'),
		messageRead: receive('message.read'),
		messageUnread: receive('message.unread'),
		messageArchived: receive('message.archived'),
		messageUnarchived: receive('message.unarchived'),
		messageInteracted: receive('message.interacted'),
		messageLinkClicked: receive('message.link_clicked'),
		workflowRecipientRunStarted: receive('workflow_recipient_run.started'),
		workflowRecipientRunCompleted: receive('workflow_recipient_run.completed'),
		workflowRecipientRunError: receive('workflow_recipient_run.error'),
		commitsPromoted: receive('commits.promoted'),
		branchCreated: receive('branch.created'),
		branchDeleted: receive('branch.deleted'),
		branchRebased: receive('branch.rebased'),
		audienceUpdated: receive('audience.updated'),
		audienceCommitted: receive('audience.committed'),
		audienceArchived: receive('audience.archived'),
		broadcastArchived: receive('broadcast.archived'),
		broadcastUnarchived: receive('broadcast.unarchived'),
		emailLayoutUpdated: receive('email_layout.updated'),
		emailLayoutCommitted: receive('email_layout.committed'),
		emailLayoutArchived: receive('email_layout.archived'),
		emailLayoutUnarchived: receive('email_layout.unarchived'),
		goalUpdated: receive('goal.updated'),
		goalArchived: receive('goal.archived'),
		guideUpdated: receive('guide.updated'),
		guideCommitted: receive('guide.committed'),
		guideArchived: receive('guide.archived'),
		guideUnarchived: receive('guide.unarchived'),
		messageTypeUpdated: receive('message_type.updated'),
		messageTypeCommitted: receive('message_type.committed'),
		messageTypeArchived: receive('message_type.archived'),
		messageTypeUnarchived: receive('message_type.unarchived'),
		partialUpdated: receive('partial.updated'),
		partialCommitted: receive('partial.committed'),
		partialArchived: receive('partial.archived'),
		partialUnarchived: receive('partial.unarchived'),
		reusableRequestUpdated: receive('reusable_request.updated'),
		reusableRequestCommitted: receive('reusable_request.committed'),
		reusableRequestArchived: receive('reusable_request.archived'),
		reusableRequestUnarchived: receive('reusable_request.unarchived'),
		translationUpdated: receive('translation.updated'),
		translationCommitted: receive('translation.committed'),
		translationArchived: receive('translation.archived'),
		translationUnarchived: receive('translation.unarchived'),
		workflowUpdated: receive('workflow.updated'),
		workflowCommitted: receive('workflow.committed'),
		workflowArchived: receive('workflow.archived'),
		workflowUnarchived: receive('workflow.unarchived'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: z.looseObject({
				type: z.literal(event),
				data: z.looseObject({}),
				event_data: z.looseObject({}).optional(),
			}),
			response: eventSchema,
			description: 'Knock ' + event + ' notification.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = KnockPluginOptions['webhookHooks'];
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
							async before(ctx: KnockContext, request: WebhookRequest) {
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
