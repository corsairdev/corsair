import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { ButtondownContext, ButtondownPluginOptions } from '../index';
import { subscribe, unsubscribe } from './subscribe';
export const events = {
	'advertising_slot.inquiry': 'advertisingSlot.inquiry',
	'advertising_slot.purchased': 'advertisingSlot.purchased',
	'automation.invoked': 'automation.invoked',
	'date.day.started': 'date.dayStarted',
	'date.month.started': 'date.monthStarted',
	'date.week.started': 'date.weekStarted',
	'date.year.started': 'date.yearStarted',
	'bigcommerce.customer.created': 'bigcommerce.customerCreated',
	'bigcommerce.customer.updated': 'bigcommerce.customerUpdated',
	'bigcommerce.order.created': 'bigcommerce.orderCreated',
	'bigcommerce.order.updated': 'bigcommerce.orderUpdated',
	'email.created': 'email.created',
	'email.deleted': 'email.deleted',
	'email.send.started': 'email.sendStarted',
	'email.sent': 'email.sent',
	'email.status.changed': 'email.statusChanged',
	'email.updated': 'email.updated',
	'external_feed_item.created': 'externalFeedItem.created',
	'export.completed': 'export.completed',
	'export.created': 'export.created',
	'export.failed': 'export.failed',
	'firewall.blocked': 'firewall.blocked',
	'mention.created': 'mention.created',
	'memberful.member.updated': 'memberful.memberUpdated',
	'memberful.subscription.created': 'memberful.subscriptionCreated',
	'memberful.subscription.deleted': 'memberful.subscriptionDeleted',
	'note.created': 'note.created',
	'note.deleted': 'note.deleted',
	'patreon.member.updated': 'patreon.memberUpdated',
	'patreon.membership.created': 'patreon.membershipCreated',
	'patreon.membership.deleted': 'patreon.membershipDeleted',
	'shopify.customer.created': 'shopify.customerCreated',
	'shopify.customer.updated': 'shopify.customerUpdated',
	'social_mention.created': 'socialMention.created',
	'stripe.charge.succeeded': 'stripe.chargeSucceeded',
	'stripe.checkout.session.completed': 'stripe.checkoutSessionCompleted',
	'stripe.customer.updated': 'stripe.customerUpdated',
	'stripe.invoice.upcoming': 'stripe.invoiceUpcoming',
	'stripe.subscription.activated': 'stripe.subscriptionActivated',
	'stripe.subscription.churning': 'stripe.subscriptionChurning',
	'stripe.subscription.deactivated': 'stripe.subscriptionDeactivated',
	'subscriber.activation_bounced': 'subscriber.activationBounced',
	'subscriber.activation_clicked': 'subscriber.activationClicked',
	'subscriber.activation_complained': 'subscriber.activationComplained',
	'subscriber.activation_deferred': 'subscriber.activationDeferred',
	'subscriber.activation_delivered': 'subscriber.activationDelivered',
	'subscriber.activation_opened': 'subscriber.activationOpened',
	'subscriber.activation_rejected': 'subscriber.activationRejected',
	'subscriber.bounced': 'subscriber.bounced',
	'subscriber.changed_email': 'subscriber.changedEmail',
	'subscriber.churned': 'subscriber.churned',
	'subscriber.clicked': 'subscriber.clicked',
	'subscriber.commented': 'subscriber.commented',
	'subscriber.complained': 'subscriber.complained',
	'subscriber.confirmed': 'subscriber.confirmed',
	'subscriber.created': 'subscriber.created',
	'subscriber.deferred': 'subscriber.deferred',
	'subscriber.deleted': 'subscriber.deleted',
	'subscriber.delivered': 'subscriber.delivered',
	'subscriber.dropped_from_import': 'subscriber.droppedFromImport',
	'subscriber.imported': 'subscriber.imported',
	'subscriber.opened': 'subscriber.opened',
	'subscriber.paid': 'subscriber.paid',
	'subscriber.paused': 'subscriber.paused',
	'subscriber.resumed': 'subscriber.resumed',
	'subscriber.referred': 'subscriber.referred',
	'subscriber.referred.paid': 'subscriber.referredPaid',
	'subscriber.rejected': 'subscriber.rejected',
	'subscriber.replied': 'subscriber.replied',
	'subscriber.sent': 'subscriber.sent',
	'subscriber.responded_to_survey': 'subscriber.respondedToSurvey',
	'subscriber.tags.changed': 'subscriber.tagsChanged',
	'subscriber.trial_ended': 'subscriber.trialEnded',
	'subscriber.trial_started': 'subscriber.trialStarted',
	'subscriber.type.changed': 'subscriber.typeChanged',
	'subscriber.unsubscribed': 'subscriber.unsubscribed',
	'subscriber.updated': 'subscriber.updated',
	'subscriber.viewed_checkout_page': 'subscriber.viewedCheckoutPage',
	'survey.cleared_responses': 'survey.clearedResponses',
	'survey.created': 'survey.created',
	'survey.deleted': 'survey.deleted',
	'survey.updated': 'survey.updated',
	'form.created': 'form.created',
	'form.deleted': 'form.deleted',
	'form.updated': 'form.updated',
} as const;
type Event = keyof typeof events;
const reference = z.string().regex(/^[A-Za-z0-9_-]{1,160}$/);
const eventSchema = z.object({
	id: reference.optional(),
	event_type: z.enum(Object.keys(events) as Event[]),
	data: z.object({
		newsletter: reference.nullish().catch(undefined),
		subscriber: reference.nullish().catch(undefined),
		email: reference.nullish().catch(undefined),
	}),
});

// Webhook bodies are untrusted until the event parser has checked their shape.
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
		header(request.headers, 'x-buttondown-signature') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const supplied = header(headers, 'x-buttondown-signature');
	if (!secret?.trim() || !supplied || !rawBody || !parse(rawBody)) return false;
	const digest = /^sha256=([a-f0-9]{64})$/i.exec(supplied)?.[1];
	if (!digest) return false;
	return timingSafeEqual(
		Buffer.from(digest, 'hex'),
		createHmac('sha256', secret).update(rawBody).digest(),
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const payload = parse(req.rawBody);
		return payload ? events[payload.event_type] : null;
	},
	subscribe,
	unsubscribe,
};
function receive(
	event: Event,
): CorsairWebhook<ButtondownContext, unknown, z.output<typeof eventSchema>> {
	return {
		match: (request) => parse(request.body)?.event_type === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Buttondown signature',
				};
			const data = parse(request.rawBody ?? request.payload);
			if (!data || data.event_type !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Buttondown event',
				};
			return { success: true, data };
		},
	};
}
export const webhooks = {
	advertisingSlot: {
		inquiry: receive('advertising_slot.inquiry'),
		purchased: receive('advertising_slot.purchased'),
	},
	automation: { invoked: receive('automation.invoked') },
	date: {
		dayStarted: receive('date.day.started'),
		monthStarted: receive('date.month.started'),
		weekStarted: receive('date.week.started'),
		yearStarted: receive('date.year.started'),
	},
	bigcommerce: {
		customerCreated: receive('bigcommerce.customer.created'),
		customerUpdated: receive('bigcommerce.customer.updated'),
		orderCreated: receive('bigcommerce.order.created'),
		orderUpdated: receive('bigcommerce.order.updated'),
	},
	email: {
		created: receive('email.created'),
		deleted: receive('email.deleted'),
		sendStarted: receive('email.send.started'),
		sent: receive('email.sent'),
		statusChanged: receive('email.status.changed'),
		updated: receive('email.updated'),
	},
	externalFeedItem: { created: receive('external_feed_item.created') },
	export: {
		completed: receive('export.completed'),
		created: receive('export.created'),
		failed: receive('export.failed'),
	},
	firewall: { blocked: receive('firewall.blocked') },
	mention: { created: receive('mention.created') },
	memberful: {
		memberUpdated: receive('memberful.member.updated'),
		subscriptionCreated: receive('memberful.subscription.created'),
		subscriptionDeleted: receive('memberful.subscription.deleted'),
	},
	note: { created: receive('note.created'), deleted: receive('note.deleted') },
	patreon: {
		memberUpdated: receive('patreon.member.updated'),
		membershipCreated: receive('patreon.membership.created'),
		membershipDeleted: receive('patreon.membership.deleted'),
	},
	shopify: {
		customerCreated: receive('shopify.customer.created'),
		customerUpdated: receive('shopify.customer.updated'),
	},
	socialMention: { created: receive('social_mention.created') },
	stripe: {
		chargeSucceeded: receive('stripe.charge.succeeded'),
		checkoutSessionCompleted: receive('stripe.checkout.session.completed'),
		customerUpdated: receive('stripe.customer.updated'),
		invoiceUpcoming: receive('stripe.invoice.upcoming'),
		subscriptionActivated: receive('stripe.subscription.activated'),
		subscriptionChurning: receive('stripe.subscription.churning'),
		subscriptionDeactivated: receive('stripe.subscription.deactivated'),
	},
	subscriber: {
		activationBounced: receive('subscriber.activation_bounced'),
		activationClicked: receive('subscriber.activation_clicked'),
		activationComplained: receive('subscriber.activation_complained'),
		activationDeferred: receive('subscriber.activation_deferred'),
		activationDelivered: receive('subscriber.activation_delivered'),
		activationOpened: receive('subscriber.activation_opened'),
		activationRejected: receive('subscriber.activation_rejected'),
		bounced: receive('subscriber.bounced'),
		changedEmail: receive('subscriber.changed_email'),
		churned: receive('subscriber.churned'),
		clicked: receive('subscriber.clicked'),
		commented: receive('subscriber.commented'),
		complained: receive('subscriber.complained'),
		confirmed: receive('subscriber.confirmed'),
		created: receive('subscriber.created'),
		deferred: receive('subscriber.deferred'),
		deleted: receive('subscriber.deleted'),
		delivered: receive('subscriber.delivered'),
		droppedFromImport: receive('subscriber.dropped_from_import'),
		imported: receive('subscriber.imported'),
		opened: receive('subscriber.opened'),
		paid: receive('subscriber.paid'),
		paused: receive('subscriber.paused'),
		resumed: receive('subscriber.resumed'),
		referred: receive('subscriber.referred'),
		referredPaid: receive('subscriber.referred.paid'),
		rejected: receive('subscriber.rejected'),
		replied: receive('subscriber.replied'),
		sent: receive('subscriber.sent'),
		respondedToSurvey: receive('subscriber.responded_to_survey'),
		tagsChanged: receive('subscriber.tags.changed'),
		trialEnded: receive('subscriber.trial_ended'),
		trialStarted: receive('subscriber.trial_started'),
		typeChanged: receive('subscriber.type.changed'),
		unsubscribed: receive('subscriber.unsubscribed'),
		updated: receive('subscriber.updated'),
		viewedCheckoutPage: receive('subscriber.viewed_checkout_page'),
	},
	survey: {
		clearedResponses: receive('survey.cleared_responses'),
		created: receive('survey.created'),
		deleted: receive('survey.deleted'),
		updated: receive('survey.updated'),
	},
	form: {
		created: receive('form.created'),
		deleted: receive('form.deleted'),
		updated: receive('form.updated'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			payload: eventSchema,
			response: eventSchema,
			description:
				'Buttondown ' + event + ' notification with sensitive fields omitted.',
		},
	]),
);
// Core runs before hooks ahead of the handler. Do not let a forged delivery
// invoke user code or skip the handler's rejection.
type Hooks = ButtondownPluginOptions['webhookHooks'];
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
							before(ctx: ButtondownContext, request: WebhookRequest) {
								if (request.hubVerified === true || verify(request, ctx.key)) {
									const payload = parse(request.rawBody ?? request.payload);
									if (
										payload &&
										events[payload.event_type] === group + '.' + action
									)
										return before(ctx, { ...request, payload });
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
